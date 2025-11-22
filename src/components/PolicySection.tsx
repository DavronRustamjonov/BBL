import { Calendar, FileText } from "lucide-react";

interface PolicySectionProps {
  type: "privacy" | "terms" | "cookie";
}

export function PolicySection({ type }: PolicySectionProps) {
  const content = {
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "November 15, 2024",
      sections: [
        {
          heading: "1. Information We Collect",
          content:
            "We collect information you provide directly to us, including your name, email address, age, gender, health goals, dietary restrictions, and food preferences. We also automatically collect certain information about your device when you use our services, including IP address, browser type, and usage data.",
        },
        {
          heading: "2. How We Use Your Information",
          content:
            "We use the information we collect to provide, maintain, and improve our services, including creating personalized meal recommendations, communicating with you about our services, monitoring and analyzing trends and usage, and detecting and preventing fraudulent activities.",
        },
        {
          heading: "3. Information Sharing and Disclosure",
          content:
            "We do not sell, trade, or rent your personal information to third parties. We may share your information with service providers who perform services on our behalf, when required by law, or to protect our rights and the safety of our users.",
        },
        {
          heading: "4. Data Security",
          content:
            "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.",
        },
        {
          heading: "5. Your Rights and Choices",
          content:
            "You have the right to access, correct, or delete your personal information. You may also opt-out of receiving promotional communications from us. To exercise these rights, please contact our support team.",
        },
        {
          heading: "6. Cookies and Tracking Technologies",
          content:
            "We use cookies and similar tracking technologies to collect and track information about your use of our services. You can control cookies through your browser settings, but disabling cookies may limit your ability to use certain features.",
        },
        {
          heading: "7. Children's Privacy",
          content:
            "Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we discover we have collected information from a child under 13, we will delete it immediately.",
        },
        {
          heading: "8. Changes to This Privacy Policy",
          content:
            "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the 'Last Updated' date.",
        },
        {
          heading: "9. Contact Us",
          content:
            "If you have any questions about this Privacy Policy, please contact us at privacy@rizqai.com or through our Help Center.",
        },
      ],
    },
    terms: {
      title: "Terms of Service",
      lastUpdated: "November 15, 2024",
      sections: [
        {
          heading: "1. Acceptance of Terms",
          content:
            "By accessing and using Rizq AI, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.",
        },
        {
          heading: "2. Description of Service",
          content:
            "Rizq AI provides personalized meal recommendations and nutritional information based on user preferences and health goals. Our service is for informational purposes only and does not constitute medical advice.",
        },
        {
          heading: "3. User Accounts",
          content:
            "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.",
        },
        {
          heading: "4. User Responsibilities",
          content:
            "You agree to provide accurate information, use the service lawfully, not interfere with the service's operation, and respect the intellectual property rights of Rizq AI and other users.",
        },
        {
          heading: "5. Medical Disclaimer",
          content:
            "The information provided by Rizq AI is for educational purposes only. It is not intended as medical advice and should not replace consultation with qualified healthcare professionals. Always consult your doctor before making significant dietary changes, especially if you have medical conditions.",
        },
        {
          heading: "6. Intellectual Property",
          content:
            "All content on Rizq AI, including text, graphics, logos, and software, is the property of Rizq AI or its licensors and is protected by copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our written permission.",
        },
        {
          heading: "7. Limitation of Liability",
          content:
            "Rizq AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. Our total liability shall not exceed the amount you paid for the service.",
        },
        {
          heading: "8. Termination",
          content:
            "We reserve the right to terminate or suspend your account at any time for violation of these Terms or for any other reason at our discretion. You may also terminate your account at any time through your account settings.",
        },
        {
          heading: "9. Changes to Terms",
          content:
            "We may modify these Terms at any time. We will notify users of significant changes. Your continued use of the service after changes constitutes acceptance of the modified Terms.",
        },
        {
          heading: "10. Governing Law",
          content:
            "These Terms shall be governed by and construed in accordance with applicable laws. Any disputes shall be resolved in the appropriate courts.",
        },
      ],
    },
    cookie: {
      title: "Cookie Policy",
      lastUpdated: "November 15, 2024",
      sections: [
        {
          heading: "1. What Are Cookies",
          content:
            "Cookies are small text files stored on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our services.",
        },
        {
          heading: "2. Types of Cookies We Use",
          content:
            "Essential Cookies: Required for the website to function properly. Performance Cookies: Help us understand how visitors interact with our website. Functionality Cookies: Remember your preferences and settings. Targeting Cookies: Used to deliver relevant advertisements.",
        },
        {
          heading: "3. Essential Cookies",
          content:
            "These cookies are necessary for our website to function. They enable basic functions like page navigation, secure access to certain areas, and remember items in your shopping cart. The website cannot function properly without these cookies.",
        },
        {
          heading: "4. Performance and Analytics Cookies",
          content:
            "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and services based on user behavior.",
        },
        {
          heading: "5. Functionality Cookies",
          content:
            "These cookies allow our website to remember choices you make (such as your username, language, or region) and provide enhanced, more personalized features. They may also remember changes you've made to customizable parts of web pages.",
        },
        {
          heading: "6. Targeting and Advertising Cookies",
          content:
            "These cookies are used to deliver advertisements more relevant to you and your interests. They also help limit the number of times you see an advertisement and measure the effectiveness of advertising campaigns.",
        },
        {
          heading: "7. Third-Party Cookies",
          content:
            "We may use third-party service providers who may set cookies on your device to provide their services. These third parties have their own privacy policies governing the use of information they collect.",
        },
        {
          heading: "8. Managing Cookies",
          content:
            "Most web browsers allow you to control cookies through browser settings. You can set your browser to refuse cookies or delete certain cookies. However, blocking all cookies may impact your ability to use our services fully.",
        },
        {
          heading: "9. Cookie Duration",
          content:
            "Session Cookies: Temporary cookies that are deleted when you close your browser. Persistent Cookies: Remain on your device for a set period or until you delete them manually.",
        },
        {
          heading: "10. Updates to This Policy",
          content:
            "We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.",
        },
      ],
    },
  };

  const currentContent = content[type];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="mb-2">{currentContent.title}</h2>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Last Updated: {currentContent.lastUpdated}</span>
        </div>
      </div>

      {/* Introduction */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/10">
        <p className="text-muted-foreground">
          {type === "privacy" &&
            "At Rizq AI, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service."}
          {type === "terms" &&
            "Welcome to Rizq AI. These Terms of Service govern your use of our website and services. Please read them carefully before using our platform."}
          {type === "cookie" &&
            "This Cookie Policy explains how Rizq AI uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them."}
        </p>
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        {currentContent.sections.map((section, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-sm border border-border"
          >
            <h3 className="mb-3">{section.heading}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 text-center border border-primary/10">
        <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
        <h3 className="mb-2">Questions About This {currentContent.title}?</h3>
        <p className="text-muted-foreground mb-6">
          If you have any questions or concerns, please don't hesitate to contact
          us.
        </p>
        <button className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors">
          Contact Legal Team
        </button>
      </div>
    </div>
  );
}
