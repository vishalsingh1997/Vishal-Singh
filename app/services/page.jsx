"use client";

import Link from "next/link";
import React from "react";
import { BsArrowDownRight } from "react-icons/bs";
import { delay, motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Frontend Development",
    description:
      "I create modern, responsive, and interactive user interfaces using React, Next.js, and Tailwind CSS with a strong focus on performance and user experience.",
    path: "/contact",
  },
  {
    num: "02",
    title: "Full Stack Web Development",
    description:
      "I build scalable and high-performance web applications using the MERN stack and Next.js, handling everything from frontend UI to backend APIs and database architecture.",
    path: "/contact",
  },

  {
    num: "03",
    title: "WordPress Development",
    description:
      "I design visually stunning and fully customized WordPress websites using Elementor and Divi, helping you elevate your online presence with ease.",
    path: "/contact",
  },
  {
    num: "04",
    title: "Shopify Development",
    description:
      "I develop and customize Shopify stores, including theme customization, performance optimization, and conversion-focused design to grow your eCommerce business.",
    path: "/contact",
  },
  {
    num: "05",
    title: "SEO",
    description:
      "I offer comprehensive SEO services, expertly managing both on-page and off-page strategies to boost visibility.",
    path: "/contact",
  },
  {
    num: "06",
    title: "Figma Design/MockUp",
    description:
      "I can design customized logos, mock-ups, and wireframes in Figma, perfectly aligned with your project needs.",
    path: "/contact",
  },
];

const Services = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 lg:py-0">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
          }}
          className="grid  grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {services.map((serviceItem, index) => {
            return (
              <div
                key={index}
                className="flex flex-1 flex-col gap-6 group justify-center"
              >
                <div className="w-full flex items-center justify-between">
                  <div className="font-extrabold text-5xl text-outline text-transparent group-hover:text-outline-hover transition-all duration-500 ">
                    {serviceItem.num}
                  </div>
                  <Link
                    href={serviceItem.path}
                    aria-label={`Contact me about ${serviceItem.title}`}
                    className="w-[70px] h-[70px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45 group-hover:scale-105"
                  >
                    <BsArrowDownRight className="text-primary text-3xl" />
                  </Link>
                </div>
                <h2 className="text-3xl font-bold leading-none group-hover:text-accent transition-all duration-500">
                  {serviceItem.title}
                </h2>
                <p className="text-white/60">{serviceItem.description}</p>
                <div className="border-b border-white/20 w-full"></div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
