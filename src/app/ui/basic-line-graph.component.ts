import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    inject,
    input,
    viewChild,
} from '@angular/core';
import { Point } from '../common/types';

function _scale(_domain: unknown, _range: unknown) {
    const domain = _domain as number[];
    const range = _range as number[];
    const m = (range[1] - range[0]) / (domain[1] - domain[0]);
    return (num: number) => range[0] + m * (num - domain[0]);
}

@Component({
    selector: '[basic-line-graph]',
    template: `
        <canvas #canvas class="text-base-content h-full w-full"></canvas>
    `,
    styles: [
        `
            :host {
                display: block;
            }
        `,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BasicLineGraphComponent {
    private _element = inject<ElementRef<HTMLElement>>(ElementRef);

    /** CPU is the first (solid) series and memory is the second (dashed). */
    public readonly lines = input<Point[][]>([]);

    private readonly _canvas_el =
        viewChild<ElementRef<HTMLCanvasElement>>('canvas');

    private _canvas_sized = false;

    constructor() {
        // Draw after render each time the lines change. There is no timer.
        // A theme change shows on the next lines update.
        afterRenderEffect(() => this._drawGraph(this.lines()));
    }

    private _setupCanvas(canvas_el: HTMLCanvasElement) {
        const container_box =
            this._element.nativeElement.getBoundingClientRect();
        canvas_el.width = container_box.width * 2;
        canvas_el.height = container_box.height * 2;
    }

    private _drawGraph(lines: Point[][]) {
        const _canvas_el = this._canvas_el();
        if (!_canvas_el?.nativeElement) return;
        if (!this._canvas_sized) {
            this._setupCanvas(_canvas_el.nativeElement);
            this._canvas_sized = true;
        }
        const ctx = _canvas_el.nativeElement.getContext('2d');
        if (!ctx) return;
        let { width, height } = _canvas_el.nativeElement;
        const style = getComputedStyle(_canvas_el.nativeElement);
        const color = style.getPropertyValue('--muted').trim();
        const cpu = style.getPropertyValue('--chart-1').trim();
        const memory = style.getPropertyValue('--chart-2').trim();
        ctx.clearRect(0, 0, width, height);
        ctx.save();
        const padding = 12;
        ctx.translate(padding, padding);
        width -= padding * 2;
        height -= padding * 2;
        const axis_start = { x: 40, y: 16 };
        const subdivisions = 4;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        // Y-Axis Lines
        ctx.setLineDash([6, 4]);
        for (let i = 0; i < subdivisions; i++) {
            ctx.beginPath();
            ctx.moveTo(
                axis_start.x,
                (height - axis_start.y) * (i / subdivisions),
            );
            ctx.lineTo(width - 2, (height - axis_start.y) * (i / subdivisions));
            ctx.stroke();
        }
        ctx.setLineDash([]);
        // Draw Y-Axis Labels
        ctx.font = '20px "Fira Code Variable"';
        ctx.fillStyle = color;
        ctx.fillText('50%', -4, (height - axis_start.y) / 2 + 8);
        ctx.fillText('100%', -12, 8);
        // Draw X-Axis Labels
        ctx.fillText('0', width - 12, height + 4);
        ctx.fillText('60s', axis_start.x, height + 4);

        // Draw Lines
        lines.forEach((line, index) =>
            this._drawLine(
                ctx,
                [axis_start.x, 0, width - axis_start.x, height - axis_start.y],
                line,
                index === 0 ? cpu : memory,
                index !== 0,
            ),
        );

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;

        // X-Axis
        ctx.beginPath();
        ctx.moveTo(axis_start.x, 0);
        ctx.lineTo(axis_start.x, height - axis_start.y);
        ctx.stroke();
        // Y-Axis
        ctx.beginPath();
        ctx.moveTo(axis_start.x, height - axis_start.y);
        ctx.lineTo(width, height - axis_start.y);
        ctx.stroke();

        ctx.restore();
    }

    private _drawLine(
        ctx: CanvasRenderingContext2D,
        [box_x, box_y, box_w, box_h],
        points: Point[],
        color: string,
        dashed: boolean,
    ) {
        let count = 0;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        if (dashed) ctx.setLineDash([12, 8]);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(box_w + box_x, box_h + box_y);
        for (const { x, y } of points) {
            if (count > 60) break;
            ctx.lineTo(
                box_w * ((60 - x) / 60) + box_x,
                box_h * ((100 - y) / 100) - 1 + box_y,
            );
            count += 1;
        }
        while (count < 60) {
            count += 1;
            ctx.lineTo(box_w * ((60 - count) / 60) + box_x, box_h - 1 + box_y);
        }
        ctx.lineTo(box_x, box_h - 1 + box_y);
        ctx.stroke();
        ctx.globalAlpha = 0.12;
        ctx.fill();
        ctx.restore();
    }
}
