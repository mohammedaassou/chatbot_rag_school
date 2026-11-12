import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownMessageProps {
  content: string;
}

export function MarkdownMessage({ content }: MarkdownMessageProps) {
  return (
    <div className="wrap-anywhere [&>*+*]:mt-3
      [&_:is(h1,h2,h3,h4,h5,h6)]:font-semibold [&_:is(h1,h2,h3,h4,h5,h6)]:leading-[1.4]
      [&_h1]:text-xl/[1.4] [&_h2]:text-lg/[1.4] [&_h3]:text-base/[1.4]
      [&_:is(ul,ol)]:pl-6 [&_ul]:list-disc [&_ol]:list-decimal [&_li+li]:mt-1
      [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-2
      [&_blockquote]:border-l-[3px] [&_blockquote]:border-slate-400 [&_blockquote]:pl-3 [&_blockquote]:text-slate-600
      [&_code]:rounded [&_code]:bg-slate-200 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em]
      [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-slate-900 [&_pre]:p-3 [&_pre]:whitespace-pre [&_pre]:text-slate-50
      [&_pre_code]:bg-transparent [&_pre_code]:p-0
      [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:border-collapse
      [&_:is(th,td)]:border [&_:is(th,td)]:border-slate-300 [&_:is(th,td)]:px-3 [&_:is(th,td)]:py-1.5
      [&_th]:bg-slate-200 [&_th]:font-semibold [&_hr]:border-slate-300">
      <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
        {content}
      </ReactMarkdown>
    </div>
  );
}
