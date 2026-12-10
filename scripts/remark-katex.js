import katex from 'katex';
import { visit } from 'unist-util-visit';

export default function remarkKatex() {
    return (tree) => {
        visit(tree, ['math', 'inlineMath'], (node) => {
            const html = katex.renderToString(node.value, {
                displayMode: node.type === 'math',
                throwOnError: true,
                trust: false
            });

            // Keep LaTeX braces and generated markup out of Svelte's expression parser.
            node.type = 'html';
            node.value = `{@html ${JSON.stringify(html)}}`;
        });
    };
}
