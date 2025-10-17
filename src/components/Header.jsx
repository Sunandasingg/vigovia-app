import React from "react";

export default function Header() {
    return (
        <header className="w-full">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex items-center justify-between py-6">
                    {/* "Logo" as styled text */}
                    <div className="flex items-center space-x-3">
                        <div className="text-2xl font-extrabold text-navy-900">
                            <span className="inline-block text-3xl">✈️</span>
                            <span className="ml-2 text-2xl" style={{ color: "#021F47" }}>
                                VIGOVIA
                            </span>
                            <span className="ml-1 text-sm font-light" style={{ color: "#4BA3C3" }}>
                                AVIATION
                            </span>
                        </div>
                        <div className="text-sm text-gray-500 italic hidden sm:block">
                            Fly Beyond Ordinary
                        </div>
                    </div>

                    {/* Right-side contact / small CTA */}
                    <div className="text-right">
                        <div className="text-sm text-gray-600">Concierge</div>
                        <div className="text-sm font-medium">concierge@vigovia.com</div>
                    </div>
                </div>

                {/* Decorative gradient bar under header — matches PDF header feel */}
                <div
                    className="h-2 rounded-lg"
                    style={{
                        background: "linear-gradient(90deg,#021F47 0%,#14446B 50%, #4BA3C3 100%)",
                    }}
                />
            </div>
        </header>
    );
}
