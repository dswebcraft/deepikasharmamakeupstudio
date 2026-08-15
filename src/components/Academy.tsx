import React from 'react';
import { Sparkles, GraduationCap, Clock, Award, CheckCircle2, BookOpen, MessageCircle, ArrowRight, Layers, Users, Calendar, ShieldCheck } from 'lucide-react';
import { COURSES_DATA, CourseItem, BUSINESS_WHATSAPP } from '../config/businessData';
import { CertificatePortal } from './CertificatePortal';
import { ScrollReveal } from './ScrollReveal';
import { MakeupBrushIcon } from './CategoryIcons';

interface AcademyProps {
  onOpenBooking: (courseName?: string) => void;
  onOpenAIChat: (query?: string) => void;
}

export const Academy: React.FC<AcademyProps> = ({ onOpenBooking, onOpenAIChat }) => {
  return (
    <section id="academy" className="py-16 sm:py-24 bg-neutral-950 text-neutral-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-widest shadow-md">
              <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Lakmé Certified Artist Guidance & Studio Certification</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-amber-100 tracking-tight leading-tight">
              Professional Makeup Training Academy
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed max-w-2xl mx-auto">
              Learn directly from <strong className="text-amber-300 font-semibold">Deepika (Lakmé Academy Certified Professional)</strong>. Master HD & Airbrush bridal techniques with 100% practical training on live models.
            </p>
          </div>
        </ScrollReveal>

        {/* Courses List */}
        <div className="space-y-12 w-full">
          {COURSES_DATA.map((course: CourseItem, idx: number) => (
            <ScrollReveal key={course.id} direction="up" delay={0.1 * idx}>
              <div
                className="rounded-3xl bg-neutral-900 border border-amber-500/20 hover:border-amber-500/50 p-6 sm:p-8 transition-all duration-300 shadow-2xl w-full"
              >
              <div className="w-full space-y-6">
                
                {/* Top Section: Details & Pricing (2-Column Grid) */}
                <div className="grid lg:grid-cols-12 gap-8 items-start w-full">
                  
                  {/* Course Details Column */}
                  <div className="lg:col-span-7 space-y-6 flex flex-col justify-between w-full h-full">
                    
                    <div className="space-y-6">
                      {/* Title & Badges */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider border border-amber-500/40 flex items-center gap-1.5">
                            <MakeupBrushIcon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span>{course.level}</span>
                          </span>
                          <span className="px-3 py-1 rounded-full bg-neutral-950 text-neutral-200 text-xs font-medium border border-neutral-800 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-amber-400" />
                            {course.duration}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-amber-100 tracking-tight leading-snug">
                          {course.title}
                        </h3>
                      </div>

                      <p className="text-sm text-neutral-300 font-light leading-relaxed">
                        {course.description}
                      </p>

                      {/* Highlights Grid */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          Key Student Benefits
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {course.highlights.map((h, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Course Syllabus / Modules */}
                      <div className="space-y-3 pt-3 border-t border-neutral-800">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-amber-400" />
                          <span>Syllabus & Course Modules</span>
                        </h4>

                        {/* Combo Course: All 3 Levels listed */}
                        {(course.level1Basic && course.level2Intermediate && course.level3Advanced) ? (
                          <div className="space-y-2.5">
                            {/* Level 1: Basic */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-amber-500/20 space-y-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px] uppercase border border-amber-500/30 inline-block">
                                Level 1: Basic Foundation
                              </span>
                              <ul className="space-y-1 text-xs text-neutral-300">
                                {course.level1Basic.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                                    <span className="leading-tight">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Level 2: Intermediate */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-amber-500/20 space-y-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 font-bold text-[10px] uppercase border border-yellow-500/30 inline-block">
                                Level 2: Intermediate Mastery
                              </span>
                              <ul className="space-y-1 text-xs text-neutral-300">
                                {course.level2Intermediate.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 shrink-0 mt-1.5" />
                                    <span className="leading-tight">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Level 3: Advanced */}
                            <div className="p-3 rounded-xl bg-neutral-950 border border-amber-500/20 space-y-1.5">
                              <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px] uppercase border border-purple-500/30 inline-block">
                                Level 3: Advanced Royal & Airbrush
                              </span>
                              <ul className="space-y-1 text-xs text-neutral-300">
                                {course.level3Advanced.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0 mt-1.5" />
                                    <span className="leading-tight">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          /* Single Level Modules List */
                          <div className="p-3 rounded-xl bg-neutral-950 border border-amber-500/20">
                            <ul className="space-y-1.5 text-xs text-neutral-300">
                              {(course.level1Basic || course.level2Intermediate || course.level3Advanced || course.modules)?.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                                  <span className="leading-snug">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Certificate Info */}
                    <div className="p-4 rounded-2xl bg-neutral-950 border border-amber-500/30 flex items-center gap-3 mt-4">
                      <Award className="w-8 h-8 text-amber-400 shrink-0" />
                      <div className="space-y-0.5">
                        <span className="block text-xs font-bold text-amber-200">Studio Certification</span>
                        <span className="block text-[11px] text-neutral-400">{course.certificateInfo}</span>
                      </div>
                    </div>

                  </div>

                  {/* Pricing & CTA Card Column */}
                  <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-neutral-950 border border-amber-500/30 flex flex-col space-y-4 shadow-xl w-full self-start">
                    
                    {/* Fee & Discount Banner */}
                    <div className="space-y-2 text-center p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <span className="text-[11px] text-amber-400 uppercase tracking-widest font-bold">Course Fees</span>
                      <div className="text-3xl sm:text-4xl font-serif font-extrabold text-amber-300">
                        {course.fees}
                      </div>
                      {course.priceNote && (
                        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold leading-snug">
                          {course.priceNote}
                        </div>
                      )}
                    </div>

                    {/* Combo Special Savings Breakdown Box for All-in-One Masterclass */}
                    {course.id === "pro-bridal-masterclass" && (
                      <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-amber-500/15 border border-amber-500/40 space-y-2 shadow-inner">
                        <div className="flex items-center justify-between text-xs font-bold text-amber-200">
                          <span>Level 1 + Level 2 + Level 3 Separately:</span>
                          <span className="line-through text-neutral-400 font-normal">₹55,000</span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-extrabold text-emerald-400">
                          <span>All-in-One Combo Price:</span>
                          <span className="text-sm font-bold text-amber-300">₹35,000</span>
                        </div>
                        <p className="text-[11px] text-emerald-300 font-semibold pt-1 border-t border-amber-500/20 text-center flex items-center justify-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>Instant Flat ₹20,000 Savings on Combo Enrolment!</span>
                        </p>
                      </div>
                    )}

                    {/* Batch Features & Inclusions */}
                    <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 pb-1 border-b border-neutral-800">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Batch Features & Inclusions</span>
                      </h5>
                      
                      <ul className="space-y-2 text-xs text-neutral-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>100% Practical Training on Live Models</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>Small Batches (Personal One-on-One Guidance)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>Flexible Morning & Afternoon Timings</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>Official Studio Certificate Awarded</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Product Knowledge & Vanity Kit Guidance</span>
                        </li>
                      </ul>
                    </div>

                    {/* Action Buttons Stack */}
                    <div className="space-y-2.5 pt-1">
                      <a
                        href={`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(`Hello Deepika Academy, I want to enquire about joining the "${course.title}" (${course.fees}).`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-500 transition-all shadow-md active:scale-98"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Enquire on WhatsApp</span>
                      </a>

                      <button
                        onClick={() => onOpenBooking(course.title)}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-md active:scale-98"
                      >
                        <span>Reserve Seat in Next Batch</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onOpenAIChat(`Deepika AI, mujhe ${course.title} ke batch timing aur syllabus ki complete details batayein.`)}
                        className="w-full py-2.5 px-4 rounded-xl border border-amber-500/40 text-amber-300 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-neutral-900 transition-all active:scale-98"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Ask AI About This Course</span>
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Studio Official Certificate Sample & Student Download Portal */}
        <ScrollReveal direction="up" delay={0.2}>
          <CertificatePortal />
        </ScrollReveal>

      </div>
    </section>
  );
};

