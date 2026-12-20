import React from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  getParentLinksForTopic,
  type ParentLinkTopic,
} from '../utils/parentClinicLinks';

interface ParentClinicBridgeProps {
  topic: ParentLinkTopic;
}

/**
 * زوج‌درمان سایت آموزشی است؛ رزرو و خدمات کلینیک روی پیوند امن انجام می‌شود.
 * این بلوک هر صفحه آموزشی را به صفحه خدماتی متناظر در peyvandamn.ir وصل می‌کند.
 */
export const ParentClinicBridge: React.FC<ParentClinicBridgeProps> = ({ topic }) => {
  const links = getParentLinksForTopic(topic);
  return (
    <section
      aria-label="رزرو و خدمات کلینیک پیوند امن"
      className="bg-[#EDF2EE] border border-[#D3E0D7] rounded-2xl p-6 sm:p-8 my-10"
    >
      <h2 className="text-base sm:text-lg font-extrabold text-[#292D2A] mb-2">
        رزرو و خدمات کلینیک پیوند امن
      </h2>
      <p className="text-xs sm:text-sm text-[#555650] leading-relaxed mb-5">
        این صفحه راهنمای آموزشی است؛ برای رزرو جلسه و مشاهده خدمات کلینیک، به وب‌سایت
        کلینیک پیوند امن مراجعه کنید. ساعت کاری کلینیک: شنبه تا چهارشنبه ۱۱ تا ۱۹،
        پنج‌شنبه ۱۱ تا ۱۵، جمعه تعطیل.
      </p>
      <ul className="flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 bg-[#344A42] hover:bg-[#273932] text-[#FCFBF8] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              <span>{link.label}</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
