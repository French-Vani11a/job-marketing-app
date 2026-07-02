import Card from '../components/Card'
import SectionHeader from '../components/SectionHeader'
import FAQAccordion from '../components/FAQAccordion'
import WhatsAppButton from '../components/WhatsAppButton'
import Button from '../components/Button'
import { WHATSAPP_MESSAGES } from '../utils/whatsapp'
import InnerPageHero, { PageAccent } from '../components/InnerPageHero'

const FAQ_ITEMS = [
  {
    question: 'Do job seekers pay to submit their details?',
    answer:
      'No. It is completely free for job seekers to submit their details and CV. We never charge candidates for our recruitment services.',
  },
  {
    question: 'How do I submit my CV?',
    answer:
      'Visit our Job Seekers page, fill in the form with your details, and upload your CV in PDF, DOC, or DOCX format. You can also send your CV to us directly via WhatsApp.',
  },
  {
    question: 'How long does it take to be contacted?',
    answer:
      'Our team reviews new submissions regularly. If a suitable opportunity is available, we will reach out as soon as possible. If not immediately, your details remain on file for future opportunities.',
  },
  {
    question: 'Do you guarantee employment?',
    answer:
      'We cannot guarantee employment, but we work hard to match qualified candidates with suitable vacancies based on employer requirements and your profile.',
  },
  {
    question: 'Can employers request temporary or contract workers?',
    answer:
      'Yes. We assist employers with full-time, part-time, contract, temporary, and internship placements, depending on their staffing needs.',
  },
  {
    question: 'What industries do you recruit for?',
    answer:
      'We recruit across a wide range of industries, including retail & hospitality, manufacturing, construction, finance & accounting, healthcare, logistics & transport, admin & office support, and sales & marketing.',
  },
  {
    question: 'How do employers submit vacancies?',
    answer:
      'Employers can visit our Employers page and complete our staffing request form with the role details, or contact us directly via WhatsApp or email.',
  },
  {
    question: 'How is personal information handled?',
    answer:
      'We treat all personal and company information confidentially. Details submitted are only used for recruitment purposes and are not shared without consent.',
  },
  {
    question: 'Can I contact you directly on WhatsApp?',
    answer:
      'Yes. You can reach us directly on WhatsApp for quick questions, to submit your CV, or to discuss a staffing request.',
  },
]

export default function FAQ() {
  return (
    <div className="overflow-hidden bg-slate-950">
      <InnerPageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions from job seekers and employers."
        accent="blue"
      />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#101827_0%,#0f172a_55%,#020617_100%)] py-14 sm:py-20">
        <PageAccent variant="bubbles" position="right" />
        <div className="relative mx-auto max-w-screen-md px-4 sm:px-6">
        <Card className="border-white/10 bg-white/[0.08] px-6 shadow-2xl shadow-black/20 backdrop-blur-none sm:px-8 sm:backdrop-blur-xl">
          <FAQAccordion items={FAQ_ITEMS} />
        </Card>

        <Card className="mt-10 flex flex-col items-center gap-4 border-white/10 bg-white/[0.08] p-8 text-center shadow-xl shadow-black/10 backdrop-blur-none sm:flex-row sm:justify-between sm:text-left sm:backdrop-blur">
          <div>
            <SectionHeader title="Still have questions?" align="left" className="[&_h2]:text-white" />
            <p className="mt-2 text-sm text-slate-300">
              Reach out to our team directly and we&apos;ll be happy to help.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
            <WhatsAppButton message={WHATSAPP_MESSAGES.general} />
          </div>
        </Card>
        </div>
      </section>
    </div>
  )
}
