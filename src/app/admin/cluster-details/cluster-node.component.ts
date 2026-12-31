import {
    Component,
    computed,
    ElementRef,
    input,
    OnChanges,
    OnInit,
    signal,
    SimpleChanges,
    viewChild,
    WritableSignal,
} from '@angular/core';

import { humanReadableByteCount } from '../../common/general';
import { Point } from '../../common/types';
import { BasicLineGraphComponent } from '../../ui/basic-line-graph.component';
import { TranslatePipe } from '../../ui/translate.pipe';
import { PlaceClusterRunCounts } from './cluster.utilities';

export interface PlaceClusterNode {
    hostname: string;
    cpu_count: number;
    core_cpu: number;
    total_cpu: number;
    memory_total: number;
    memory_usage: number;
    core_memory: number;
    run_count?: PlaceClusterRunCounts;
}

export interface PlaceClusterUsageStamp {
    id: number;
    cpu: number;
    memory: number;
}

@Component({
    selector: 'admin-cluster-node',
    template: `
        @if (show_name()) {
            <h4>{{ node()?.hostname }}</h4>
        }
        <div class="border-divider mb-2 h-36 w-full rounded-lg border p-2">
            <div basic-line-graph [lines]="lines()" class="h-full w-full"></div>
        </div>
        <div class="memory-utilisation">
            <div class="grid grid-cols-2 gap-2">
                <div
                    class="border-divider flex flex-1 flex-col items-center justify-center space-y-1 rounded-lg border p-1"
                >
                    <div class="border-t-2 border-(--chart-1) pt-1 text-center">
                        {{ 'ADMIN.CLUSTERS_CPU_USAGE' | translate }}
                    </div>
                    <div class="mono text-2xl font-medium sm:text-3xl">
                        {{ node()?.total_cpu.toFixed(0) }}%
                    </div>
                    <div
                        class="mono text-muted text-center text-xs wrap-anywhere"
                    >
                        {{
                            'ADMIN.CLUSTERS_CPU_CORES'
                                | translate: { count: node()?.cpu_count || 0 }
                        }}
                    </div>
                </div>
                <div
                    class="border-divider flex flex-1 flex-col items-center justify-center space-y-1 rounded-lg border p-1"
                >
                    <div
                        class="border-t-2 border-dashed border-(--chart-2) pt-1 text-center"
                    >
                        {{ 'ADMIN.CLUSTERS_MEMORY_USAGE' | translate }}
                    </div>
                    <div class="mono text-2xl font-medium sm:text-3xl">
                        {{ memory_percentage().toFixed(0) }}%
                    </div>
                    <div
                        class="mono text-muted text-center text-xs wrap-anywhere"
                    >
                        {{ used_memory() }}/{{ total_memory() }}
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [],
    imports: [TranslatePipe, BasicLineGraphComponent],
})
export class AdminClusterNodeComponent implements OnChanges, OnInit {
    public readonly show_name = input(true);
    /** Node to display on the view */
    public readonly node = input<PlaceClusterNode>(undefined);
    /** Historical data for node */
    public readonly history = input<PlaceClusterUsageStamp[]>(undefined);
    /** Store for the chart data object */
    // private _chart: Chart;
    /**  */
    public readonly lines: WritableSignal<Point[][]> = signal([]);

    public readonly used_memory = computed(() => {
        return humanReadableByteCount((this.node()?.memory_usage || 0) * 1024)
            .replace('GB', '')
            .replace('MB', '')
            .trim();
    });

    public readonly total_memory = computed(() => {
        return humanReadableByteCount((this.node()?.memory_total || 0) * 1024);
    });

    public readonly memory_percentage = computed(() => {
        return (
            ((this.node()?.memory_usage || 0) /
                (this.node()?.memory_total || 1)) *
            100
        );
    });

    public readonly _chart_el =
        viewChild<ElementRef<HTMLCanvasElement>>('chart');

    public ngOnInit() {
        this.generateCharts();
    }

    public ngOnChanges(changes: SimpleChanges) {
        if (changes.history && this.history()) {
            this.generateCharts();
        }
    }

    public generateCharts(): void {
        this.lines.set([
            this.history().map(({ cpu }, idx) => ({ x: idx, y: cpu })),
            this.history().map(({ memory }, idx) => ({ x: idx, y: memory })),
        ]);
    }
}
