import Markdown from "react-markdown";

export default function TextBox({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <>
      <div
        className={`transition-all ${className ?? undefined} max-h-[150px] w-full max-w-[420px] scrollCastom break-words whitespace-pre-wrap`}
      >
        <Markdown>{text}</Markdown>
      </div>
      <span className="text-primary cursor-pointer text-sm mt-2"></span>
    </>
  );
}
