import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

// marked and Shiki load on first use, so pages without markdown skip them.
const loadRenderer = () => import('./markdown-render');

@Pipe({
    name: 'markdown',
    standalone: true,
})
export class MarkdownPipe implements PipeTransform {
    private readonly sanitizer = inject(DomSanitizer);

    public async transform(
        value: string | null | undefined,
        format?: 'changelog',
    ): Promise<SafeHtml> {
        const { renderMarkdown } = await loadRenderer();
        const html = await renderMarkdown(value ?? '', format);
        return this.sanitizer.bypassSecurityTrustHtml(html);
    }
}
