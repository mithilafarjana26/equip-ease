
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    CalendarDays,
    CreditCard,
    PackageCheck,
    ArrowUpRight,
    ArrowDown,
    Check,
    Plus,
    Minus,
    ShieldCheck,
    Truck,
    Clock,
    Headphones,
    Sparkles,
    MoveUpRight,
} from "lucide-react";

const Works = () => {
    const [activeFaq, setActiveFaq] = useState(0);

    const steps = [
        {
            number: "01",
            title: "Discover what you need.",
            subtitle: "EXPLORE EQUIPMENT",
            description:
                "Start by exploring our diverse collection of equipment. From construction machinery to photography gear, find everything in one place.",
            icon: Search,
            details: ["Browse multiple categories", "Compare prices and brands", "Check equipment availability"],
            color: "bg-blue-100 text-blue-700",
        },
        {
            number: "02",
            title: "Choose your rental plan.",
            subtitle: "SELECT & BOOK",
            description:
                "Found your perfect match? Select your preferred rental duration, quantity, and submit your booking application.",
            icon: CalendarDays,
            details: ["Select rental duration", "Choose required quantity", "Submit your application"],
            color: "bg-violet-100 text-violet-700",
        },
        {
            number: "03",
            title: "Confirm your payment.",
            subtitle: "SECURE CHECKOUT",
            description:
                "Review your rental information and complete the payment through our secure online payment process.",
            icon: CreditCard,
            details: ["Review booking details", "Secure online checkout", "Payment confirmation"],
            color: "bg-emerald-100 text-emerald-700",
        },
        {
            number: "04",
            title: "Get ready to work.",
            subtitle: "RECEIVE EQUIPMENT",
            description:
                "Once everything is confirmed, arrange pickup or delivery where available and start bringing your project to life.",
            icon: PackageCheck,
            details: ["Get booking confirmation", "Arrange pickup or delivery", "Start your project"],
            color: "bg-orange-100 text-orange-700",
        },
    ];

    const advantages = [
        {
            icon: ShieldCheck,
            title: "Trust comes first",
            description: "Transparent equipment details and secure payment processing.",
        },
        {
            icon: Clock,
            title: "Your time matters",
            description: "A simple booking experience without unnecessary complications.",
        },
        {
            icon: Truck,
            title: "Convenience built in",
            description: "Flexible rental periods and delivery options where available.",
        },
        {
            icon: Headphones,
            title: "Here to help",
            description: "A smoother rental experience with support when you need it.",
        },
    ];

    const faqs = [
        {
            question: "How do I start renting equipment?",
            answer:
                "Visit the equipment collection, choose your preferred item, select rental duration and quantity, and submit your booking application.",
        },
        {
            question: "Can I rent equipment for a short period?",
            answer:
                "Yes. Depending on the equipment listing, daily, weekly, and monthly rental options are available.",
        },
        {
            question: "How can I make a payment?",
            answer:
                "You can complete your rental payment through the secure online checkout process.",
        },
        {
            question: "Can I get equipment delivered?",
            answer:
                "Some equipment listings offer delivery services. Check the delivery information on the equipment details page before booking.",
        },
    ];

    return (
        <main className="bg-white text-slate-800 overflow-hidden">

            {/* Hero */}
            <section className="relative pt-20 pb-24 px-5 lg:pt-28">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/50 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="flex items-center gap-3 mb-7">
                                <span className="w-10 h-[2px] bg-indigo-600" />
                                <span className="text-xs font-bold tracking-[3px] text-indigo-600 uppercase">
                                    The Rental Journey
                                </span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-extrabold leading-[1.08] tracking-tight">
                                Less Owning.
                                <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
                                    More Doing.
                                </span>
                            </h1>

                            <p className="text-slate-500 text-lg leading-8 mt-8 max-w-lg">
                                Getting the right equipment shouldn't be
                                complicated. EquipNest makes it easier to
                                discover, book, and rent the tools you need
                                for every project.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-9">
                                <Link
                                    href="/all-equipment"
                                    className="inline-flex items-center gap-3 px-7 py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                                >
                                    Find Equipment
                                    <ArrowUpRight size={19} />
                                </Link>

                                <a
                                    href="#steps"
                                    className="inline-flex items-center gap-2 px-5 py-4 font-semibold text-slate-600 hover:text-indigo-600 transition"
                                >
                                    Discover the process
                                    <ArrowDown size={17} />
                                </a>
                            </div>

                            <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-x-8 gap-y-4">
                                <div>
                                    <p className="font-bold text-slate-800">Easy</p>
                                    <p className="text-xs text-slate-400 mt-1">Booking process</p>
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800">Flexible</p>
                                    <p className="text-xs text-slate-400 mt-1">Rental duration</p>
                                </div>
                                <div>
                                    <p className="font-bold text-slate-800">Secure</p>
                                    <p className="text-xs text-slate-400 mt-1">Online payment</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Hero Image Composition */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="relative rounded-[32px] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200"
                                    alt="Professional equipment"
                                    className="w-full h-[400px] md:h-[540px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

                                <div className="absolute bottom-8 left-8 text-white">
                                    <p className="text-sm tracking-widest uppercase text-white/70">
                                        EquipNest Experience
                                    </p>
                                    <h3 className="text-2xl sm:text-3xl font-bold mt-2">
                                        Your next project
                                        <br /> starts here.
                                    </h3>
                                </div>
                            </div>

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -top-6 -left-5 sm:-left-10 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3"
                            >
                                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                                    <PackageCheck size={25} />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">Ready to Rent?</p>
                                    <p className="text-xs text-slate-400">Start exploring</p>
                                </div>
                            </motion.div>

                            <div className="absolute -bottom-5 right-4 sm:-right-6 bg-white shadow-xl rounded-2xl px-5 py-4">
                                <div className="flex items-center gap-3">
                                    <Sparkles className="text-amber-500" size={24} />
                                    <p className="font-bold text-sm">Rent smarter, live easier.</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Intro Strip */}
            <section className="bg-indigo-600 py-12 px-5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                    <h2 className="text-white text-2xl sm:text-3xl font-bold max-w-xl">
                        A smarter way to get the equipment you need.
                    </h2>
                    <p className="text-indigo-100 max-w-md leading-7">
                        Four simple steps connect you to the equipment,
                        without the commitment of purchasing it.
                    </p>
                </div>
            </section>

            {/* Timeline */}
            <section id="steps" className="py-24 px-5 scroll-mt-20">
                <div className="max-w-6xl mx-auto">

                    <div className="mb-20">
                        <span className="text-indigo-600 text-xs font-bold tracking-[3px] uppercase">
                            How it works
                        </span>
                        <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
                            Four steps.
                            <span className="block text-slate-400">
                                One easy journey.
                            </span>
                        </h2>
                    </div>

                    <div className="relative">
                        <div className="absolute left-[27px] sm:left-[39px] top-10 bottom-10 w-px bg-gradient-to-b from-blue-300 via-violet-300 to-orange-300" />

                        <div className="space-y-16">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6 }}
                                    className="relative grid grid-cols-[56px_1fr] sm:grid-cols-[80px_1fr] gap-5 sm:gap-9"
                                >
                                    <div className="relative z-10">
                                        <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl ${step.color} flex items-center justify-center border-4 border-white shadow-md`}>
                                            <step.icon size={27} />
                                        </div>
                                    </div>

                                    <div className="pb-2 border-b border-slate-100">
                                        <div className="flex flex-wrap items-center gap-3 mb-3">
                                            <span className="text-xs font-bold tracking-[2px] text-indigo-600">
                                                {step.subtitle}
                                            </span>
                                            <span className="text-xs text-slate-300 font-semibold">
                                                / {step.number}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                                            {step.title}
                                        </h3>

                                        <p className="text-slate-500 leading-8 mt-4 max-w-2xl">
                                            {step.description}
                                        </p>

                                        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 mb-8">
                                            {step.details.map((detail) => (
                                                <div key={detail} className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Check size={15} className="text-indigo-600" />
                                                    {detail}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Dark Feature Section */}
            <section className="bg-[#10172A] py-24 px-5 text-white">
                <div className="max-w-7xl mx-auto">

                    <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
                        <div>
                            <span className="text-indigo-300 text-xs font-bold tracking-[3px] uppercase">
                                Why EquipNest
                            </span>
                            <h2 className="text-4xl sm:text-5xl font-bold mt-5 leading-tight">
                                Built around
                                <span className="text-indigo-400"> your convenience.</span>
                            </h2>
                        </div>
                        <p className="text-slate-400 leading-8 max-w-lg lg:ml-auto">
                            We believe equipment access should be simple.
                            That's why every part of our platform focuses
                            on making your rental journey more convenient.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
                        {advantages.map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                className="py-10 px-5 border-b sm:border-r border-white/10 last:border-r-0"
                            >
                                <item.icon size={30} className="text-indigo-400" />
                                <h3 className="text-lg font-bold mt-7">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-slate-400 leading-7 mt-3">
                                    {item.description}
                                </p>
                                <div className="mt-7 flex items-center gap-2 text-xs text-indigo-300 font-semibold">
                                    EQUIPNEST ADVANTAGE
                                    <MoveUpRight size={14} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 px-5">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-14">

                    <div>
                        <span className="text-indigo-600 text-xs font-bold tracking-[3px] uppercase">
                            Need to know more?
                        </span>
                        <h2 className="text-4xl sm:text-5xl font-bold mt-5 leading-tight">
                            Your questions,
                            <span className="block text-slate-400">
                                answered.
                            </span>
                        </h2>
                        <p className="text-slate-500 leading-8 mt-6 max-w-sm">
                            Here are some common questions about renting
                            equipment through EquipNest.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 mt-8 text-indigo-600 font-semibold hover:gap-4 transition-all"
                        >
                            Have another question?
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div
                                key={faq.question}
                                className={`rounded-2xl border transition-all duration-300 ${
                                    activeFaq === index
                                        ? "border-indigo-200 bg-indigo-50/50"
                                        : "border-slate-200"
                                }`}
                            >
                                <button
                                    onClick={() =>
                                        setActiveFaq(activeFaq === index ? -1 : index)
                                    }
                                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left"
                                >
                                    <span className="font-bold text-slate-800">
                                        {faq.question}
                                    </span>
                                    <span className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                                        activeFaq === index
                                            ? "bg-indigo-600 text-white"
                                            : "bg-slate-100 text-slate-600"
                                    }`}>
                                        {activeFaq === index ? (
                                            <Minus size={18} />
                                        ) : (
                                            <Plus size={18} />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence>
                                    {activeFaq === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-5 sm:px-6 pb-6 text-sm text-slate-500 leading-7">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-5 pb-24">
                <div className="max-w-7xl mx-auto rounded-[30px] overflow-hidden relative bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 px-7 py-16 md:py-20 md:px-16">

                    <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border border-white/10" />
                    <div className="absolute -bottom-48 -left-20 w-96 h-96 rounded-full border border-white/10" />

                    <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
                        <span className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-2 text-sm mb-7">
                            <Sparkles size={15} />
                            Your next project starts here
                        </span>

                        <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
                            Don't buy it.
                            <br />
                            Rent it with EquipNest.
                        </h2>

                        <p className="text-indigo-100 mt-6 leading-8 max-w-xl mx-auto">
                            Discover the right equipment, book with ease,
                            and make your next project happen.
                        </p>

                        <Link
                            href="/all-equipment"
                            className="inline-flex items-center gap-3 mt-9 px-8 py-4 bg-white text-indigo-700 rounded-xl font-bold hover:bg-indigo-50 hover:-translate-y-1 transition-all shadow-xl"
                        >
                            Explore All Equipment
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Works;
