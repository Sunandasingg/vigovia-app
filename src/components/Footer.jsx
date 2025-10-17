import React from "react";

export default function Footer() {
    return (
        <footer className="w-full mt-10">
            <div className="max-w-4xl mx-auto px-4">
                <div className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
                    <div className="mb-3 sm:mb-0 text-center sm:text-left">
                        <div className="font-medium" style={{ color: "#021F47" }}>
                            Vigovia Aviation
                        </div>
                        <div>Concierge: concierge@vigovia.com | +91 98765 43210</div>
                    </div>

                    <div className="text-center sm:text-right">
                        <div className="italic">Your journey, elevated.</div>
                        <div className="text-xs text-gray-400 mt-1">www.vigoviaair.com</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
