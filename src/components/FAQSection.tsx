import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const faqData = [
  {
    question: "How does Rizq AI personalize meal recommendations?",
    answer:
      "Rizq AI uses advanced AI algorithms to analyze your health goals, dietary restrictions, medical conditions, and personal preferences. Based on this information, we create customized meal plans that align with your nutritional needs and taste preferences.",
  },
  {
    question: "Can I use Rizq AI if I have dietary restrictions?",
    answer:
      "Absolutely! Rizq AI supports a wide range of dietary restrictions including halal, vegetarian, vegan, gluten-free, dairy-free, keto, low-carb, and more. You can select multiple restrictions during the personalization process.",
  },
  {
    question: "How accurate are the calorie and nutrition calculations?",
    answer:
      "Our nutritional data is sourced from verified databases and reviewed by certified nutritionists. While we strive for accuracy, individual ingredient variations may cause slight differences. Always consult with your healthcare provider for specific medical dietary needs.",
  },
  {
    question: "Can I save and share my meal plans?",
    answer:
      "Yes! Once you create an account, you can save your favorite meals, create weekly meal plans, and share them with family members or your nutritionist. Your data is securely stored and accessible from any device.",
  },
  {
    question: "Is Rizq AI suitable for managing specific health conditions?",
    answer:
      "Rizq AI offers meal recommendations for various health conditions including diabetes, heart disease, digestive issues, and more. However, our recommendations are educational and should not replace professional medical advice. Always consult your healthcare provider before making significant dietary changes.",
  },
  {
    question: "How often are new recipes added?",
    answer:
      "We add new recipes weekly! Our culinary team and nutritionists work together to create diverse, healthy, and delicious meals that cater to various dietary needs and cultural preferences.",
  },
  {
    question: "Can I adjust portion sizes and servings?",
    answer:
      "Yes! Each recipe allows you to adjust serving sizes, and the nutritional information automatically updates to reflect your changes. This helps with meal planning for families or individual portions.",
  },
  {
    question: "Is there a mobile app available?",
    answer:
      "Currently, Rizq AI is available as a responsive web application that works seamlessly on all devices. A dedicated mobile app is in development and will be available soon on iOS and Android.",
  },
  {
    question: "How much does Rizq AI cost?",
    answer:
      "Rizq AI offers a free tier with basic meal recommendations. Premium plans start at $9.99/month and include unlimited personalized meal plans, advanced nutritional tracking, shopping lists, and priority support.",
  },
  {
    question: "Can I request specific recipes or cuisines?",
    answer:
      "Yes! Premium members can submit recipe requests through our Community section. We review all requests and prioritize based on user demand and nutritional value.",
  },
];

export function FAQSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2">Frequently Asked Questions</h2>
        <p className="text-muted-foreground">
          Find answers to common questions about Rizq AI and our services.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-4">
        {faqData.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="bg-white rounded-xl border border-border px-6 shadow-sm"
          >
            <AccordionTrigger className="hover:no-underline py-4">
              <span className="text-left">{faq.question}</span>
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 text-center border border-primary/10">
        <h3 className="mb-2">Still have questions?</h3>
        <p className="text-muted-foreground mb-6">
          Can't find the answer you're looking for? Our support team is here to
          help.
        </p>
        <button className="bg-primary text-white px-6 py-3 rounded-full hover:bg-primary/90 transition-colors">
          Contact Support
        </button>
      </div>
    </div>
  );
}
