"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { BsSendFill } from "react-icons/bs";
import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

const info = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    description: "+91-6395458500",
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: "vishal1997official@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: "New Delhi, India",
  },
];

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, service: value });
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    try {
      await emailjs.send("service_n4tykla", "template_o3v91zi", formData, "BARMjYz2LnjU4Zn52");
      setFormData({ firstname: "", lastName: "", email: "", phone: "", service: "", message: "" });
      toast.success("Message sent successfully!", { position: "bottom-right", theme: "dark" });
    } catch (err) {
      console.error("Failed to send email:", err);
      toast.error("Could not send your message. Please try again.", { position: "bottom-right", theme: "dark" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-[30px]">
          {/* form  */}
          <div className="lg:h-[54%] order-2 lg:order-none ">
            <form
              action=""
              onSubmit={sendEmail}
              className="flex flex-col  gap-6 p-10 bg-[#27272c] rounded-xl "
            >
              <h3 className="text-4xl text-accent">Let's Work together</h3>
              <p className="text-white/60">
                Please fill out the form below to inquire about the services I
                offer. I will get back to you promptly. Thank you! 🚀
              </p>
              <fieldset disabled={isSending} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <label className="flex flex-col gap-2" htmlFor="firstname">
                    First Name
                    <Input id="firstname" type="text" name="firstname" autoComplete="given-name" value={formData.firstname} onChange={handleChange} required />
                  </label>
                  <label className="flex flex-col gap-2" htmlFor="lastName">
                    Last Name
                    <Input id="lastName" type="text" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} />
                  </label>
                  <label className="flex flex-col gap-2" htmlFor="email">
                    Email Address
                    <Input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
                  </label>
                  <label className="flex flex-col gap-2" htmlFor="phone">
                    Phone Number
                    <Input id="phone" type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} required />
                  </label>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="service">Service</label>
                  <Select value={formData.service} onValueChange={handleSelectChange} disabled={isSending}>
                    <SelectTrigger id="service" className="w-full">
                      <SelectValue placeholder="Select a Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Select a Service</SelectLabel>
                        <SelectItem value="frontend-development">Frontend Development</SelectItem>
                        <SelectItem value="web-development">Full Stack Web Development</SelectItem>
                        <SelectItem value="wp-development">WordPress Development</SelectItem>
                        <SelectItem value="shopify-development">Shopify Development</SelectItem>
                        <SelectItem value="seo-service">SEO Services</SelectItem>
                        <SelectItem value="figma-design">Figma Design and Mockups</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <label className="flex flex-col gap-2" htmlFor="message">
                  Message
                  <Textarea id="message" className="h-[220px]" name="message" value={formData.message} onChange={handleChange} required />
                </label>
                <Button type="submit" disabled={isSending} className="max-w-48 gap-2 disabled:opacity-50" size="md">
                  {isSending ? "Sending..." : "Send Message"}
                  <BsSendFill aria-hidden="true" />
                </Button>
              </fieldset>
            </form>
          </div>
          {/* info */}
          <div className="flex flex-1 items-center lg:justify-end order-1 lg:order-none mb-8 lg:mb-0">
            <ul className="flex flex-col gap-10">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="flex items-center justify-center  w-[52px] h-[52px] lg:w-[72px] lg:h-[72px] bg-[#27272c] text-accent rounded-[8px]">
                      <div className="text-2xl">{item.icon} </div>
                    </div>
                    <div>
                      <p className="text-white/60">{item.title}</p>
                      <h3 className="text-md text-wrap">{item.description}</h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
