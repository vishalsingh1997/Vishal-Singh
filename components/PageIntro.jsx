import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PageIntro({ index, label, title, accent, description, action }) {
  return <div className="page-intro"><div><div className="eyebrow"><span className="accent">✳</span> {index} / {label}</div><h2>{title} <em>{accent}</em><span className="accent">.</span></h2></div><div className="page-intro-aside"><p>{description}</p>{action && <Link href={action.href} download={action.download || undefined}>{action.label} <ArrowUpRight size={16}/></Link>}</div></div>;
}
