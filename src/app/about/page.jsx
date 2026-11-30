
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Clock,
    Users,
    Truck,
    Target,
    Heart,
    Lightbulb,
    Award,
    PackageCheck,
    Headphones,
    Zap,
} from "lucide-react";

const About = () => {
    const features = [
        {
            icon: ShieldCheck,
            title: "Trusted & Secure",
            description:
                "We prioritize safety and trust with verified equipment owners and secure rental transactions.",
        },
        {
            icon: Clock,
            title: "Flexible Rentals",
            description:
                "Rent equipment according to your schedule with flexible daily, weekly, and monthly options.",
        },
        {
            icon: Truck,
            title: "Easy Delivery",
            description:
                "Get access to convenient delivery options and receive equipment right where you need it.",
        },
        {
            icon: Headphones,
            title: "Customer Support",
            description:
                "Our team is always ready to help you enjoy a smooth and hassle-free rental experience.",
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Explore Equipment",
            description:
                "Browse a wide range of equipment and find the perfect tools for your needs.",
        },
        {
            number: "02",
            title: "Book Your Rental",
            description:
                "Choose your rental duration, quantity, and submit your booking request.",
        },
        {
            number: "03",
            title: "Make Payment",
            description:
                "Complete your payment through our secure online payment system.",
        },
        {
            number: "04",
            title: "Get Started",
            description:
                "Receive your equipment and focus on getting your work done.",
        },
    ];

    const values = [
        {
            icon: Target,
            title: "Our Mission",
            description:
                "To make equipment rental simple, affordable, and accessible for everyone by connecting customers with reliable equipment owners.",
        },
        {
            icon: Lightbulb,
            title: "Our Vision",
            description:
                "To become a trusted rental platform where people can access the right equipment anytime, without the burden of ownership.",
        },
        {
            icon: Heart,
            title: "Our Values",
            description:
                "We believe in trust, transparency, convenience, and building lasting relationships with our customers and partners.",
        },
    ];

    return (
        <main className="bg-white text-slate-800 overflow-hidden">

            {/* Hero Section */}
            <section className="relative px-5 pt-20 pb-24 md:pt-28 md:pb-32">
                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-100/60 blur-[100px] rounded-full -z-0" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-100/60 blur-[100px] rounded-full -z-0" />

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-6">
                            <Zap size={16} />
                            Discover the EquipNest Difference
                        </span>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                            Making Equipment
                            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                                Rental Simple
                            </span>
                            For Everyone.
                        </h1>

                        <p className="text-slate-500 text-base md:text-lg leading-8 mt-7 max-w-xl">
                            Welcome to EquipNest! We connect people with the
                            equipment they need, making renting easier,
                            smarter, and more affordable. From professional
                            tools to everyday equipment, everything you need
                            is just a few clicks away.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">
                            <Link
                                href="/all-equipment"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-1 transition-all"
                            >
                                Explore Equipment
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 border border-slate-200 px-7 py-3.5 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="rounded-3xl overflow-hidden shadow-2xl shadow-indigo-100 border-8 border-white">
                            <img
                                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200"
                                alt="Professional equipment workspace"
                                className="w-full h-[350px] md:h-[470px] object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-7 -left-3 md:-left-8 bg-white shadow-xl rounded-2xl p-5 flex items-center gap-4">
                            <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
                                <PackageCheck size={28} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    Rent Smarter
                                </h3>
                                <p className="text-sm text-slate-500">
                                    Own less, do more.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-20 px-5 bg-slate-50">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">
                        Who We Are
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-4">
                        Your Equipment Rental Partner
                    </h2>
                    <p className="text-slate-500 leading-8 mt-6 text-base md:text-lg">
                        EquipNest is a modern equipment rental platform
                        designed to remove the challenges of finding and
                        accessing essential equipment. We bring equipment
                        owners and renters together in one convenient place.
                        Whether you are working on a construction project,
                        organizing an event, capturing special moments, or
                        managing agricultural work, EquipNest helps you find
                        what you need without investing in expensive purchases.
                    </p>
                </div>
            </section>

            {/* Mission Vision Values */}
            <section className="py-24 px-5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">
                            What Drives Us
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            Our Purpose & Values
                        </h2>
                        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
                            Everything we do is guided by our commitment to
                            making equipment rental better for everyone.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-7">
                        {values.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all"
                            >
                                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-violet-100 text-indigo-600">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mt-6">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 leading-7 mt-3">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 px-5 bg-slate-50">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">
                            Why EquipNest?
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                            Everything You Need,
                            <span className="block text-indigo-600">
                                All in One Place.
                            </span>
                        </h2>
                        <p className="text-slate-500 leading-8 mt-5 mb-9">
                            We understand that finding the right equipment
                            can be challenging. That's why we created a
                            platform focused on convenience, reliability,
                            and a better rental experience.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-7">
                            {features.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex gap-4"
                                >
                                    <div className="shrink-0 w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                        <item.icon size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 leading-6 mt-2">
                                            {item.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200"
                            alt="Equipment and construction work"
                            className="w-full h-[480px] object-cover rounded-3xl shadow-xl"
                        />
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-indigo-950/40 to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                            <h3 className="text-2xl font-bold">
                                Work Better. Rent Smarter.
                            </h3>
                            <p className="text-white/85 mt-2">
                                The right equipment makes every project easier.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 px-5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-indigo-600 font-bold text-sm uppercase tracking-widest">
                            Simple Process
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            How EquipNest Works
                        </h2>
                        <p className="text-slate-500 mt-4">
                            Getting the equipment you need is easier than ever.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                className="relative p-7 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                            >
                                <span className="text-5xl font-extrabold text-indigo-100">
                                    {step.number}
                                </span>
                                <h3 className="font-bold text-xl mt-5">
                                    {step.title}
                                </h3>
                                <p className="text-slate-500 text-sm leading-7 mt-3">
                                    {step.description}
                                </p>
                                {index !== 3 && (
                                    <ArrowRight className="hidden lg:block absolute -right-5 top-10 text-indigo-300 z-10" />
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-5 pb-24">
                <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 px-7 py-16 md:px-16 text-center text-white">
                    <div className="absolute w-72 h-72 rounded-full border border-white/10 -top-32 -left-20" />
                    <div className="absolute w-96 h-96 rounded-full border border-white/10 -bottom-64 -right-20" />

                    <div className="relative z-10">
                        <div className="flex justify-center mb-5">
                            <div className="p-4 rounded-2xl bg-white/15">
                                <Users size={32} />
                            </div>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Ready to Make Your Next Project Easier?
                        </h2>
                        <p className="text-indigo-100 mt-5 max-w-2xl mx-auto leading-7">
                            Join EquipNest today and discover a smarter way
                            to find, rent, and manage equipment.
                        </p>
                        <Link
                            href="/all-equipment"
                            className="inline-flex items-center gap-2 mt-8 bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 hover:-translate-y-1 transition-all shadow-lg"
                        >
                            Start Exploring
                            <ArrowRight size={19} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
