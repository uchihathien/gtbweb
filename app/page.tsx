// app/page.tsx - Homepage with Header/Footer Components
"use client";

import Link from "next/link";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Chất lượng cao - Giá tốt nhất
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Giải pháp Cơ khí
                        <br />
                        <span className="text-blue-200">Chuyên nghiệp</span>
                    </h1>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        Cung cấp linh kiện, phụ tùng và dịch vụ sửa chữa cơ khí chất lượng cao.
                        Đặt hàng online, giao hàng tận nơi.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/products"
                            className="px-8 py-4 rounded-xl bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                        >
                            Xem sản phẩm →
                        </Link>
                        <Link
                            href="/services"
                            className="px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
                        >
                            Đặt dịch vụ
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 bg-white border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <StatCard value="500+" label="Sản phẩm" />
                        <StatCard value="1000+" label="Khách hàng" />
                        <StatCard value="50+" label="Kỹ thuật viên" />
                        <StatCard value="24/7" label="Hỗ trợ" />
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 px-4 flex-1">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800 mb-4">Dịch vụ của chúng tôi</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Giải pháp toàn diện cho nhu cầu cơ khí của bạn</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon="🔧"
                            title="Sản phẩm cơ khí"
                            description="Linh kiện, phụ tùng, vật tư cơ khí chất lượng cao với giá cạnh tranh"
                            link="/products"
                            color="blue"
                        />
                        <FeatureCard
                            icon="🛠️"
                            title="Dịch vụ sửa chữa"
                            description="Đội ngũ kỹ thuật viên chuyên nghiệp, sửa chữa nhanh chóng"
                            link="/services"
                            color="green"
                        />
                        <FeatureCard
                            icon="🚚"
                            title="Giao hàng tận nơi"
                            description="Giao hàng nhanh chóng, đóng gói cẩn thận, bảo hành đầy đủ"
                            link="/products"
                            color="orange"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-slate-100">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200 text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                            Bạn cần tư vấn?
                        </h2>
                        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
                            Liên hệ với chúng tôi để được tư vấn miễn phí về giải pháp cơ khí phù hợp nhất
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/products"
                                className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors shadow-sm"
                            >
                                Xem sản phẩm
                            </Link>
                            <Link
                                href="/bookings/create"
                                className="px-8 py-4 rounded-xl border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition-colors"
                            >
                                Đặt lịch tư vấn
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

function StatCard({ value, label }: { value: string; label: string }) {
    return (
        <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{value}</div>
            <div className="text-slate-600">{label}</div>
        </div>
    );
}

function FeatureCard({ icon, title, description, link, color }: {
    icon: string;
    title: string;
    description: string;
    link: string;
    color: string;
}) {
    const colorClasses: Record<string, string> = {
        blue: "bg-blue-50 border-blue-100 hover:border-blue-300",
        green: "bg-green-50 border-green-100 hover:border-green-300",
        orange: "bg-orange-50 border-orange-100 hover:border-orange-300",
    };

    return (
        <Link href={link} className={`group p-6 rounded-2xl border-2 transition-all ${colorClasses[color]}`}>
            <div className="text-4xl mb-4">{icon}</div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
            <p className="text-sm text-slate-600">{description}</p>
        </Link>
    );
}
