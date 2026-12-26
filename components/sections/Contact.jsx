"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import PageIntro from "@/components/PageIntro";

const emptyForm = { firstname: "", lastName: "", email: "", phone: "", service: "", message: "" };
const contactDetails = [
  { icon: Mail, label: "EMAIL ME", value: "vishal1997official@gmail.com", href: "mailto:vishal1997official@gmail.com" },
  { icon: Phone, label: "CALL ME", value: "+91-6395458500", href: "tel:+916395458500" },
  { icon: MapPin, label: "BASED IN", value: "New Delhi, India" },
];
export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSending, setIsSending] = useState(false);
  const handleChange = (e) => setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);
    try {
      await emailjs.send("service_n4tykla", "template_o3v91zi", formData, "BARMjYz2LnjU4Zn52");
      setFormData(emptyForm);
      toast.success("Message sent successfully!");
    } catch (error) {
      console.error("Failed to send email:", error);
      toast.error("Could not send your message. Please try again.");
    } finally { setIsSending(false); }
  };
  return <section id="contact" className="wrap page-space portfolio-section"><PageIntro index="04" label="GET IN TOUCH" title="Let’s make" accent="something good" description="Have a project, a question or an idea? I’d love to hear about it." />
    <div className="contact-layout"><motion.aside className="contact-aside" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:0.45}}><div className="contact-note"><span className="contact-star">✳</span><p>Good work starts with <em>a conversation.</em></p><span className="small-label">TELL ME WHAT YOU’RE THINKING</span></div><div className="contact-details">{contactDetails.map(({icon: Icon,label,value,href}) => <div className="contact-detail" key={label}><span className="contact-icon"><Icon size={19}/></span><div><span className="small-label">{label}</span>{href ? <a href={href}>{value} <ArrowUpRight size={14}/></a> : <p>{value}</p>}</div></div>)}</div></motion.aside>
      <motion.form className="contact-form" onSubmit={sendEmail} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:0.45,delay:0.08}}><div className="form-heading"><div><span className="small-label">YOUR NEXT PROJECT STARTS HERE</span><h2>Drop me a message<span className="accent">.</span></h2></div><span>↗</span></div><fieldset disabled={isSending} className="form-fields"><div className="form-grid"><label>First name <span>*</span><input type="text" name="firstname" autoComplete="given-name" placeholder="Your first name" value={formData.firstname} onChange={handleChange} required/></label><label>Last name<input type="text" name="lastName" autoComplete="family-name" placeholder="Your last name" value={formData.lastName} onChange={handleChange}/></label><label>Email address <span>*</span><input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required/></label><label>Phone number <span>*</span><input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" value={formData.phone} onChange={handleChange} required/></label></div><label>What can I help with?<select name="service" value={formData.service} onChange={handleChange}><option value="">Select a service</option><option value="frontend-development">Frontend Development</option><option value="web-development">Full Stack Web Development</option><option value="wp-development">WordPress Development</option><option value="shopify-development">Shopify Development</option><option value="seo-service">SEO Services</option><option value="figma-design">Figma Design and Mockups</option></select></label><label>Tell me about your project <span>*</span><textarea name="message" rows="5" placeholder="A few details about your idea..." value={formData.message} onChange={handleChange} required/></label><button type="submit" className="button button-primary send-button" disabled={isSending}>{isSending ? "SENDING..." : "SEND MESSAGE"} <Send size={16}/></button></fieldset></motion.form>
    </div>
  </section>;
}
