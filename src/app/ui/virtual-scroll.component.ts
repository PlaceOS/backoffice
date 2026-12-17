import { NgTemplateOutlet, SlicePipe } from '@angular/common';
import {
    afterRenderEffect,
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    inject,
    input,
    OnDestroy,
    output,
    signal,
    TemplateRef,
    untracked,
    viewChild,
} from '@angular/core';

@Component({
    selector: 'virtual-scroll',
    template: `
        <div #scroll_container class="relative h-full w-full overflow-auto">
            <div
                scroll-fill
                class="w-full"
                [style.height]="scroll_area() + 'px'"
            ></div>
            @let size = list_size();
            <div [attr.role]="size ? 'list' : null">
                @for (
                    item of items() | slice: offset_start() : offset_end();
                    track $index + offset_start();
                    let i = $index
                ) {
                    <div
                        [attr.role]="size ? 'listitem' : null"
                        [attr.aria-setsize]="size"
                        [attr.aria-posinset]="
                            size ? offset_start() + i + 1 : null
                        "
                        class="absolute w-full"
                        [style.top.px]="(offset_start() + i) * row_size()"
                    >
                        <ng-container
                            *ngTemplateOutlet="
                                item_template();
                                context: {
                                    item,
                                    index: offset_start() + i,
                                    size: row_size(),
                                }
                            "
                        />
                    </div>
                }
            </div>
            <ng-content />
        </div>
    `,
    styles: [
        `
            :host {
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [NgTemplateOutlet, SlicePipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VirtualScrollComponent implements AfterViewInit, OnDestroy {
    public readonly items = input<unknown[]>([]);
    /** Omit for non-list content such as terminal lines. Use -1 for an unknown total. */
    public readonly list_size = input<number>();
    public readonly item_size = input(0);
    /** Allow text rows to grow with the root font. Other lists keep their fixed size. */
    public readonly min_item_rem = input(0);
    private readonly _min_height = signal(0);
    public readonly row_size = computed(() =>
        Math.max(this.item_size(), this._min_height()),
    );
    public readonly item_template = input<TemplateRef<unknown>>(null);
    public readonly buffer = input(2);
    public readonly scrolled = output<[number, number]>();

    private readonly _height = signal(0);
    public readonly range = computed(() =>
        Math.ceil(this._height() / this.row_size()),
    );
    public readonly offset = signal(0);
    public readonly offset_start = computed(() =>
        Math.max(this.offset() - this.buffer(), 0),
    );
    public readonly offset_end = computed(
        () => this.offset_start() + (this.range() + 2 * (this.buffer() || 2)),
    );
    public readonly scroll_area = computed(
        () => this.items().length * this.row_size(),
    );

    private _el = inject(ElementRef<HTMLElement>);
    private _scroll_container_el =
        viewChild<ElementRef<HTMLDivElement>>('scroll_container');
    private _resize_observer: ResizeObserver;
    private readonly _on_scroll = () => this.updateOffsets();

    constructor() {
        // Changing density can resize the rows without resizing the viewport.
        afterRenderEffect(() => {
            this.row_size();
            untracked(() => {
                if (this.offset()) this.scrollToIndex(this.offset());
            });
        });
    }

    public ngAfterViewInit() {
        this.updateContainer();
        this._resize_observer = new ResizeObserver(() =>
            this.updateContainer(),
        );
        this._resize_observer.observe(this._el.nativeElement);
        // Native listener so scroll events do not schedule a tick on their own
        this._scroll_container_el()?.nativeElement.addEventListener(
            'scroll',
            this._on_scroll,
            { passive: true },
        );
    }

    public ngOnDestroy() {
        this._resize_observer?.disconnect();
        this._scroll_container_el()?.nativeElement.removeEventListener(
            'scroll',
            this._on_scroll,
        );
    }

    /** Update the first visible item. Only writes state when it changes. */
    public updateOffsets() {
        const el = this._scroll_container_el()?.nativeElement;
        if (!el) return;
        const offset = Math.floor(el.scrollTop / this.row_size());
        if (offset === this.offset()) return;
        this.offset.set(offset);
        this.scrolled.emit([offset, offset + this.range()]);
    }

    public updateContainer() {
        const el = this._el?.nativeElement;
        if (!el) return;
        const box = el.getBoundingClientRect();
        if (this.min_item_rem()) {
            const rem =
                parseFloat(
                    getComputedStyle(document.documentElement).fontSize,
                ) || 16;
            this._min_height.set(Math.ceil(this.min_item_rem() * rem));
        }
        this._height.set(box.height);
        if (this.min_item_rem()) this.updateOffsets();
    }

    public scrollToIndex(index: number) {
        const el = this._scroll_container_el()?.nativeElement;
        if (!el) return;
        el.scrollTop = index * this.row_size();
        this.updateOffsets();
    }
}
