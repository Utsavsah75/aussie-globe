"use client";

import { useState } from "react";
import { RedCTA } from "components/custom/buttons/RedCTA";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

export const ConsultationForm = ({ fields }) => {
  const enabledFields = fields || [
    "fullName",
    "email",
    "phone",
    "interest",
    "agreed",
    "submit",
    "heading",
    "trustedTag",
  ];

  const show = (field) => enabledFields.includes(field);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
    agreed: false,
  });

  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formBody = new FormData();
    formBody.append("fullName", formData.fullName);
    formBody.append("email", formData.email);
    formBody.append("phone", formData.phone);
    formBody.append("interest", formData.interest);
    formBody.append("agreed", formData.agreed);

    try {
      const res = await fetch(
        "https://demo.aussieglobe.com.au/form/send-email.php",
        { method: "POST", body: formBody, mode: "cors" }
      );

      const data = await res.json();

      if (data.success) {
        setPopup({ show: true, message: "✅ Email sent successfully!", type: "success" });
        setFormData({ fullName: "", email: "", phone: "", interest: "", agreed: false });
      } else {
        setPopup({
          show: true,
          message: "⚠️ Failed to send email: " + (data.error || "Unknown error"),
          type: "error",
        });
      }
    } catch (err) {
      console.error(err);
      setPopup({ show: true, message: "⚠️ Error sending form.", type: "error" });
    } finally {
      setLoading(false);
      setTimeout(() => setPopup({ show: false, message: "", type: "" }), 3000);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className=" w-full lg:max-w-md bg-white/90 rounded-lg shadow-md overflow-hidden"
      >
        <div className="p-3 xl:p-6 space-y-4 text-xs md:text-sm text-gray-700">

          {show("heading") && (
            <div className="bg-gradient-to-r from-blue to-blue-500 text-white xl:px-6 px-2 py-2 rounded-lg">
              <h2 className="text-lg xl:text-2xl font-semibold">
                Get Your Free Consultation
              </h2>
              <p className="text-xs xl:text-sm text-white/90 font-thin">
                Expert advice tailored to your goals
              </p>
            </div>
          )}

          {show("fullName") && (
            <div>
              <label htmlFor="fullName" className="block font-medium mb-1 text-sm xl:text-base">
                Enter your full name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-1.5 xl:py-2 text-sm xl:text-base outline-none"
              />
            </div>
          )}

          {show("email") && (
            <div>
              <label htmlFor="email" className="block font-medium mb-1 text-sm xl:text-base">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 xl:py-2 text-sm xl:text-base outline-none bg-gray-50"
              />
            </div>
          )}

          {show("phone") && (
            <div>
              <label htmlFor="phone" className="block font-medium mb-1 text-sm xl:text-base">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 xl:py-2 text-sm xl:text-base outline-none bg-gray-50"
              />
            </div>
          )}

          {show("interest") && (
            <div>
              <label htmlFor="interest" className="block font-medium mb-1 text-sm xl:text-base">
                Interested In <span className="text-red-500">*</span>
              </label>
              <select
                id="interest"
                name="interest"
                required
                value={formData.interest}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md px-3 py-1.5 xl:py-2 text-sm xl:text-base outline-none bg-gray-50"
              >
                <option value="" disabled>Select your interest</option>
                <option value="education">Education</option>
                <option value="migration">Migration</option>
                <option value="visa">Visa Assistance</option>
              </select>
            </div>
          )}

          {show("agreed") && (
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="agreed"
                name="agreed"
                required
                checked={formData.agreed}
                onChange={handleChange}
                className="mt-1 bg-gray-50"
              />
              <label htmlFor="agreed" className="text-xs xl:text-sm text-gray-400 leading-tight">
                By continuing, you agree to our{" "}
                <a href="#" className="underline text-blue-500">terms</a> and{" "}
                <a href="#" className="underline text-blue-500">privacy policy</a>
              </label>
            </div>
          )}

          {show("submit") && (
            <div className="w-full flex justify-center">
              <RedCTA
                type="submit"
                disabled={loading}
                text={loading ? "Submitting..." : "Get a Free Consultation"}
                className="py-2 text-sm xl:text-base"
              />
            </div>
          )}

        </div>
      </form>


      {popup.show && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className={`px-6 py-4 rounded-lg shadow-lg text-white max-w-sm w-full text-center transition-all transform ${popup.type === "success" ? "bg-green-500" : "bg-red-500"
              }`}
          >
            {popup.message}
          </div>
          <div className="fixed inset-0 bg-black/30"></div>
        </div>
      )}

    </>
  );
};
