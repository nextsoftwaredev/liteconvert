import {
  Info,
  ShieldCheck,
  FileText,
  Mail,
  Lock,
  Globe,
  Image as ImageIcon,
  Server,
  Eye,
  Cookie,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';

interface LegalContentProps {
  page: 'about' | 'privacy' | 'terms' | 'contact';
}

const CONTACT_EMAIL = 'nextsoftware.dev@gmail.com';

function H({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h3 className="mt-6 mb-2 flex items-center gap-2 text-lg font-bold text-slate-900">
      <Icon className="h-5 w-5 text-brand-600" />
      {children}
    </h3>
  );
}

export default function LegalContent({ page }: LegalContentProps) {
  if (page === 'about') {
    return (
      <div className="space-y-3 text-slate-600 leading-relaxed">
        <H icon={Info}>About LiteConvert</H>
        <p>
          LiteConvert is a free, lightweight, browser-based image converter and
          compressor built for speed, modern formats, and strict user privacy.
          Whether you need to shrink photos for a website, convert a batch of
          images to WEBP or AVIF, or simply reduce storage usage, LiteConvert
          handles it all without installing a single app.
        </p>
        <H icon={ImageIcon}>What We Do</H>
        <p>
          Our tool supports converting JPG, PNG, WEBP, AVIF, and BMP files into
          modern formats such as AVIF and WEBP, which produce dramatically
          smaller files while keeping image quality sharp. You can also resize
          images and fine-tune the compression level to match your exact needs.
        </p>
        <H icon={Lock}>Our Privacy Commitment</H>
        <p>
          Unlike most online converters, LiteConvert never uploads your photos
          to a server. All processing happens locally on your device through
          100% client-side browser technology. Your images are never seen,
          stored, or transferred anywhere, keeping your data completely private.
        </p>
      </div>
    );
  }

  if (page === 'privacy') {
    return (
      <div className="space-y-3 text-slate-600 leading-relaxed">
        <H icon={ShieldCheck}>Privacy Policy</H>
        <p>
          Your privacy is our top priority. This policy explains how LiteConvert
          handles your data when you use our tool.
        </p>
        <H icon={Server}>100% Local Processing</H>
        <p>
          All image conversion, compression, and resizing is performed entirely
          in your browser using client-side technology. LiteConvert never
          uploads, stores, or views your files on any server. Your images never
          leave your device at any point.
        </p>
        <H icon={Eye}>Data We Do Not Collect</H>
        <p>
          We do not store, view, or collect the photos you process. We do not
          require you to create an account or sign in to use the tool. No image
          data is transmitted to us, ever.
        </p>
        <H icon={Cookie}>Cookies &amp; Third-Party Advertising</H>
        <p>
          To keep LiteConvert free, we display ads from third-party networks
          such as Google AdSense. These networks may use cookies to serve
          relevant ads based on your previous visits. You can manage your cookie
          preferences through your browser settings at any time.
        </p>
        <H icon={Globe}>Third-Party Ad Partners</H>
        <p>
          Advertisers and ad networks may use cookies as described in their own
          privacy policies. We encourage you to review the privacy policies of
          these third parties to understand how they handle data.
        </p>
        <H icon={AlertTriangle}>Changes to This Policy</H>
        <p>
          We may update this privacy policy from time to time. Changes will be
          published on this page. Continued use of the tool after changes are
          posted means you accept the updated policy.
        </p>
        <p className="pt-2 text-sm text-slate-500">
          Privacy questions? Contact us at{' '}
          <a
            className="font-semibold text-brand-600 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="space-y-3 text-slate-600 leading-relaxed">
        <H icon={FileText}>Terms of Service</H>
        <p>
          By accessing and using LiteConvert, you agree to the following terms
          and conditions. Please read them carefully.
        </p>
        <H icon={Info}>Use of the Service</H>
        <p>
          This tool is provided free of charge for both personal and commercial
          use. You are responsible for the images you process and for ensuring
          you have the rights to convert them.
        </p>
        <H icon={ShieldCheck}>Limitation of Liability</H>
        <p>
          The service is provided &ldquo;as is&rdquo; without any warranty. We
          are not liable for data loss or damages arising from the use of this
          tool. Always keep a backup of your original images.
        </p>
        <H icon={Lock}>Privacy</H>
        <p>
          Because processing happens on your device, we have no access to the
          files you convert. See our Privacy Policy for full details.
        </p>
        <H icon={Globe}>Right to Modify</H>
        <p>
          We reserve the right to change, suspend, or discontinue the service at
          any time without prior notice. These terms may be updated
          periodically.
        </p>
        <H icon={AlertTriangle}>Prohibited Use</H>
        <p>
          You may not use this tool to process images that violate the law,
          infringe on the copyrights of others, or contain offensive content.
          Violations may result in restricted access.
        </p>
        <p className="pt-2 text-sm text-slate-500">
          Questions about these terms? Contact{' '}
          <a
            className="font-semibold text-brand-600 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  // contact
  return (
    <div className="space-y-3 text-slate-600 leading-relaxed">
      <H icon={Mail}>Contact Us</H>
      <p>
        We would love to hear from you! Whether you have a question, feedback, a
        feature suggestion, or a bug report, don&rsquo;t hesitate to reach out
        to our team.
      </p>
      <div className="mt-4 rounded-xl bg-brand-50 p-5">
        <p className="flex items-center gap-3 text-slate-700">
          <Mail className="h-5 w-5 text-brand-600" />
          <span className="font-semibold">Email:</span>
          <a
            className="font-semibold text-brand-600 hover:underline"
            href={`mailto:${CONTACT_EMAIL}`}
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-3 text-sm text-slate-500">
          We aim to respond within 1-2 business days. For privacy-related
          questions, please include &ldquo;Privacy&rdquo; in the subject line.
        </p>
      </div>
      <H icon={Info}>Availability</H>
      <p>
        The LiteConvert tool is available 24/7 because it runs entirely and
        automatically in your browser. Our support team responds to emails
        during business days.
      </p>
    </div>
  );
}
