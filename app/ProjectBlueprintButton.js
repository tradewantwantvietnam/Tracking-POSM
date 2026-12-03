<CodeBlock language="javascript" editable>
"use client";


import { useState } from "react";
import { buildProjectBlueprint } from "../lib/projectBlueprint";

export default function ProjectBlueprintButton({ data }) {
const [open, setOpen] = useState(false);
const [copied, setCopied] = useState(false);

const content = buildProjectBlueprint(data);

const copyContent = async () => {
try {
await navigator.clipboard.writeText(content);
setCopied(true);
window.setTimeout(() => setCopied(false), 2000);
} catch (error) {
setCopied(false);
alert(
"Không thể tự động sao chép. Bạn hãy bấm vào khung nội dung, nhấn Ctrl+A (hoặc Cmd+A), sau đó Ctrl+C (hoặc Cmd+C)."
);
}
};

return (
<>
<button
onClick={() => setOpen(true)}
style={{
background: "#334155",
color: "#fff",
border: "none",
borderRadius: 8,
padding: "6px 14px",
fontWeight: 600,
cursor: "pointer",
}}
>
Xuất Project Blueprint
</button>

{open ? (
<div
onClick={() => setOpen(false)}
style={{
position: "fixed",
inset: 0,
zIndex: 1000,
background: "rgba(15, 23, 42, 0.55)",
display: "flex",
alignItems: "center",
justifyContent: "center",
padding: 16,
}}
>
<div
onClick={(event) => event.stopPropagation()}
style={{
width: "min(960px, 96vw)",
maxHeight: "90vh",
background: "#fff",
borderRadius: 12,
padding: 18,
display: "flex",
flexDirection: "column",
boxShadow: "0 20px 60px rgba(0,0,0,.25)",
}}
>
<div
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
gap: 12,
marginBottom: 8,
}}
>
<div>
<h3 style={{ margin: 0, fontSize: 18 }}>
Project Blueprint
</h3>
<div
style={{
marginTop: 4,
color: "#64748b",
fontSize: 12,
}}
>
Tài liệu mô tả cấu trúc, luồng chạy và chức năng – không chứa code nguồn.
</div>
</div>

<button onClick={() => setOpen(false)}>Đóng</button>
</div>

<div
style={{
display: "flex",
justifyContent: "flex-end",
margin: "8px 0",
}}
>
<button
onClick={copyContent}
style={{
background: "#1d4ed8",
color: "#fff",
border: "none",
borderRadius: 8,
padding: "8px 14px",
fontWeight: 600,
cursor: "pointer",
}}
>
{copied ? "Đã sao chép ✓" : "Sao chép toàn bộ"}
</button>
</div>

<textarea
readOnly
value={content}
onClick={(event) => event.target.select()}
style={{
width: "100%",
minHeight: 300,
height: "62vh",
resize: "vertical",
boxSizing: "border-box",
padding: 12,
border: "1px solid #d7dee8",
borderRadius: 8,
background: "#f8fafc",
color: "#263244",
fontFamily:
"ui-monospace, SFMono-Regular, Menlo, monospace",
fontSize: 12,
lineHeight: 1.55,
}}
/>

<div
style={{
marginTop: 8,
color: "#64748b",
fontSize: 12,
}}
>
Có thể sao chép toàn bộ hoặc chọn riêng phần nội dung cần dùng.
</div>
</div>
</div>
) : null}
</>
);
}
</CodeBlock>
