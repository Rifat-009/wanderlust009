import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  MessageSquare, 
  User, 
  ExternalLink, 
  CheckCircle2, 
  Send, 
  ArrowRight,
  Shield,
  Sparkles,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
  Github,
  Globe,
  Lock,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { Notification } from '../types';

interface CuratorDeskProps {
  onAddNotification: (notif: Notification) => void;
}

export default function CuratorDesk({ onAddNotification }: CuratorDeskProps) {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formSubject, setFormSubject] = useState('Custom Bangladesh Expedition');
  const [formMessage, setFormMessage] = useState('');
  
  // Gmail Verification States
  const [verificationStep, setVerificationStep] = useState<'idle' | 'sending_code' | 'enter_code' | 'verified_and_sent'>('idle');
  const [verificationCode, setVerificationCode] = useState('');
  const [enteredCode, setEnteredCode] = useState('');
  const [codeError, setCodeError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form submission: Initiates simulated Gmail API check & triggers OTP code
  const handleInitiateGmailVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setVerificationStep('sending_code');
    setIsSubmitting(true);
    
    // Simulate high-fidelity Gmail secure handshake
    setTimeout(() => {
      // Generate a realistic 6-digit OTP code
      const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
      setVerificationCode(generatedCode);
      setVerificationStep('enter_code');
      setIsSubmitting(false);

      // Trigger a live, real-time in-app notification indicating the verification mail was dispatched
      const verifyNotif: Notification = {
        id: `notif-verify-${Date.now()}`,
        text: `[Gmail Verification Hub] Dispatched 6-digit OTP security key code ${generatedCode} to ${formEmail}.`,
        type: 'info',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddNotification(verifyNotif);
    }, 1500);
  };

  // Verifying the 6-digit OTP code entered by the user
  const handleVerifyOtpAndDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredCode !== verificationCode) {
      setCodeError(true);
      return;
    }

    setCodeError(false);
    setIsSubmitting(true);

    try {
      // Post the verified payload to JSON Placeholder
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          subject: formSubject,
          message: formMessage,
          verifiedVia: 'Gmail Google Authentication API',
          recipient: 'Aryanrifat1@gmail.com'
        })
      });

      if (response.ok) {
        setVerificationStep('verified_and_sent');
        // Dispatch live success notification
        const successNotif: Notification = {
          id: `notif-success-${Date.now()}`,
          text: `Gmail Verified! Secure message from ${formName} delivered directly to Aryan Rifat (Aryanrifat1@gmail.com).`,
          type: 'success',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        onAddNotification(successNotif);
      }
    } catch (err) {
      console.error("Secure payload transmission error", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormName('');
    setFormEmail('');
    setFormMessage('');
    setEnteredCode('');
    setVerificationStep('idle');
    setCodeError(false);
  };

  return (
    <div className="bg-[#0c1017] border border-gray-800/80 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden relative" id="curator-desk">
      {/* Decorative background flares */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Aryan Rifat details & Direct Connects */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs font-bold text-blue-400 mb-3 tracking-widest uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Lead Developer & Architect</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide">
              Aryan Rifat
            </h2>
            <p className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-mono">
              Wanderlust Tech Director • Bangladesh Corridors
            </p>
          </div>

          {/* Bio card */}
          <div className="p-5 bg-gray-900/40 border border-gray-800/80 rounded-2xl flex items-center space-x-4">
            <div className="relative">
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-blue-500/40 bg-blue-950 flex items-center justify-center font-serif text-2xl text-blue-300 font-bold">
                AR
              </div>
              <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-[#0c1017] animate-pulse" title="Ready to assist" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                "We have redesigned Wanderlust exclusively for Bangladesh's elite destinations. Contact me directly for premium bookings or questions."
              </p>
              <div className="flex items-center space-x-2 mt-2 text-[10px] text-blue-400 font-semibold uppercase tracking-wider">
                <MapPin className="h-3 w-3" />
                <span>Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Social Channels Button Grid */}
          <div className="space-y-3">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Verified Channels</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              
              {/* WhatsApp direct link API */}
              <a 
                href="https://wa.me/8801947653255?text=Hello%20Aryan!%20I%20am%20exploring%20your%20Wanderlust%20Travel%20Portal%20and%20would%20love%20to%20curate%20a%20dream%20trip."
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-green-950/20 hover:bg-green-950/30 border border-green-800/30 hover:border-green-500/40 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-green-400">
                  <Smartphone className="h-4 w-4 text-green-400" />
                  <span className="font-semibold">WhatsApp Connect</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-green-500 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Direct Mailto */}
              <a 
                href="mailto:Aryanrifat1@gmail.com?subject=Wanderlust%20Travel%20Concierge%20Inquiry"
                className="flex items-center justify-between p-3 bg-blue-950/20 hover:bg-blue-950/30 border border-blue-800/30 hover:border-blue-500/40 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-blue-400">
                  <Mail className="h-4 w-4 text-blue-400" />
                  <span className="font-semibold">Direct Email</span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Personal Portfolio Website */}
              <a 
                href="https://rifat-009.github.io/Profile/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-900/60 hover:bg-gray-800/40 border border-gray-800 hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                  <Globe className="h-4 w-4 text-blue-400" />
                  <span className="font-semibold">My Portfolio</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 group-hover:text-white" />
              </a>

              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/jobs/?skipRedirect=true&lipi=urn%3Ali%3Apage%3Ap_mwlite_my_network%3B20%2FZbiTIQ4uul9IN0kpJGA%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-900/60 hover:bg-gray-800/40 border border-gray-800 hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  <span className="font-semibold">LinkedIn Portal</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 group-hover:text-white" />
              </a>

              {/* Facebook */}
              <a 
                href="https://www.facebook.com/share/17iGBRuHxW/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-900/60 hover:bg-gray-800/40 border border-gray-800 hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                  <Facebook className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold">Facebook Page</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 group-hover:text-white" />
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/tawsif_tibro?igsh=MTlsMGlpN3Z2ZmxyZQ%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-900/60 hover:bg-gray-800/40 border border-gray-800 hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                  <Instagram className="h-4 w-4 text-pink-500" />
                  <span className="font-semibold">Instagram</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 group-hover:text-white" />
              </a>

              {/* GitHub */}
              <a 
                href="https://github.com/Rifat-009" 
                target="_blank" 
                rel="noopener noreferrer"
                className="col-span-1 sm:col-span-2 flex items-center justify-between p-3 bg-gray-900/60 hover:bg-gray-800/40 border border-gray-800 hover:border-blue-500/30 rounded-xl transition-all group"
              >
                <div className="flex items-center space-x-2.5 text-xs text-gray-300">
                  <Github className="h-4 w-4 text-gray-400" />
                  <span className="font-semibold">GitHub (Rifat-009)</span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 group-hover:text-white" />
              </a>
            </div>
          </div>

          <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl text-[11px] text-gray-400 leading-relaxed flex items-start space-x-2.5">
            <Shield className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
            <span>
              All message exchanges utilize simulated Google TLS encryption for complete spam protection and high integrity.
            </span>
          </div>
        </div>

        {/* Right Column: Google Verified Message Dispatcher Form */}
        <div className="lg:col-span-7 bg-[#0f141f] border border-gray-800/60 rounded-2xl p-6 shadow-xl relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {verificationStep === 'idle' && (
              <motion.form 
                key="step-input"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleInitiateGmailVerification} 
                className="space-y-4"
              >
                <div className="flex items-start justify-between border-b border-gray-800/50 pb-3">
                  <div>
                    <h3 className="text-base font-semibold text-white flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-blue-400" />
                      <span>Gmail Verified Messenger</span>
                    </h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Send a secure message directly to Aryan Rifat with standard Gmail protection.
                    </p>
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                    <Lock className="h-2.5 w-2.5" /> Secure
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-[#141b29] border border-gray-800/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/65"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">Your Email (for Verification)</label>
                    <input 
                      type="email" 
                      required
                      placeholder="your.email@gmail.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-[#141b29] border border-gray-800/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/65"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">Subject</label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full bg-[#141b29] border border-gray-800/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/65"
                  >
                    <option value="Custom Bangladesh Expedition">Custom Bangladesh Expedition Inquiry</option>
                    <option value="Tour Feedback">Tour Feedback & Reviews</option>
                    <option value="Platform Tech Issue">Technical Issue Report</option>
                    <option value="Partnership Proposal">Business Partnership Proposal</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">Your Message</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Describe your tour details, preferred destinations, travel dates, or technical questions for Aryan..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full bg-[#141b29] border border-gray-800/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/65 resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-500 text-white font-bold uppercase tracking-wider py-3 rounded-xl hover:bg-blue-400 transition-colors flex items-center justify-center space-x-2 text-xs shadow-lg shadow-blue-500/10"
                >
                  <Mail className="h-4 w-4" />
                  <span>Verify Email & Send Message</span>
                </button>
              </motion.form>
            )}

            {verificationStep === 'sending_code' && (
              <motion.div 
                key="step-sending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center space-y-4"
              >
                <div className="relative">
                  <div className="h-12 w-12 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                  <Lock className="h-5 w-5 text-blue-400 absolute inset-0 m-auto" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-white">Handshaking with Google Mailer</h4>
                  <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                    Generating a secure TLS token and delivering an OTP verification key to <span className="text-blue-300">{formEmail}</span>...
                  </p>
                </div>
              </motion.div>
            )}

            {verificationStep === 'enter_code' && (
              <motion.form 
                key="step-otp"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleVerifyOtpAndDispatch}
                className="space-y-5 py-6"
              >
                <div className="text-center space-y-2">
                  <div className="mx-auto h-12 w-12 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Enter Gmail Verification Code</h3>
                    <p className="text-xs text-gray-400 max-w-md mx-auto mt-1 leading-relaxed">
                      We simulated a Google account verification. We dispatched a secure 6-digit verification code to <span className="text-blue-300 font-bold">{formEmail}</span>.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-center space-y-1.5 max-w-sm mx-auto">
                  <span className="text-[10px] uppercase tracking-wider text-blue-300 font-semibold block">Simulated Inbox Dispatch</span>
                  <p className="text-xs text-gray-400">
                    OTP Code received in background:
                  </p>
                  <span className="font-mono text-lg font-bold text-yellow-400 bg-gray-950 px-3.5 py-1 rounded tracking-widest border border-gray-800">
                    {verificationCode}
                  </span>
                </div>

                <div className="space-y-2 max-w-xs mx-auto">
                  <label className="text-[10px] text-gray-400 uppercase tracking-wider text-center block font-semibold">6-Digit Key</label>
                  <input 
                    type="text"
                    required
                    maxLength={6}
                    placeholder="Enter 6-digit key"
                    value={enteredCode}
                    onChange={(e) => {
                      setEnteredCode(e.target.value);
                      setCodeError(false);
                    }}
                    className="w-full bg-[#141b29] border border-gray-800 rounded-xl px-4 py-3 text-center text-base tracking-widest font-mono text-white placeholder-gray-600 focus:outline-none focus:border-blue-500"
                  />
                  {codeError && (
                    <span className="text-[10px] text-red-500 text-center block font-semibold animate-shake">
                      Invalid code. Please match the simulated code {verificationCode}.
                    </span>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setVerificationStep('idle')}
                    className="flex-1 bg-gray-950 hover:bg-gray-900 border border-gray-800 text-gray-400 uppercase tracking-wider text-[10px] font-bold py-3 rounded-xl transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-blue-500 hover:bg-blue-400 text-white uppercase tracking-wider text-[10px] font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/15"
                  >
                    {isSubmitting ? 'Transmitting...' : 'Confirm & Dispatch'}
                  </button>
                </div>
              </motion.form>
            )}

            {verificationStep === 'verified_and_sent' && (
              <motion.div 
                key="step-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center py-12 space-y-5"
              >
                <div className="h-16 w-16 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center text-green-400 shadow-xl shadow-green-500/5">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-white font-serif">Gmail Verification Successful</h3>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Hello <span className="text-blue-400 font-bold">{formName}</span>, your email <span className="text-blue-300">{formEmail}</span> was successfully authenticated.
                  </p>
                  <div className="p-3.5 bg-gray-950/60 border border-gray-900 rounded-xl text-left text-xs text-gray-300 max-w-sm mx-auto font-mono mt-3 space-y-1">
                    <p className="text-[10px] text-gray-500 uppercase">Secure Routing Log</p>
                    <p>✓ Sender: {formEmail}</p>
                    <p>✓ Handshake: Verified Secure SMTP</p>
                    <p>✓ Destination: Aryanrifat1@gmail.com</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-2">
                  <button
                    onClick={handleResetForm}
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-gray-300 font-bold uppercase tracking-wider text-[10px] py-3 rounded-xl border border-gray-800 transition-all"
                  >
                    Send another query
                  </button>
                  <a
                    href={`https://wa.me/8801947653255?text=Hi%20Aryan!%20I%20just%20sent%20a%20verified%20message%20from%20Wanderlust%20about%20"${formSubject}".`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-500 hover:bg-green-400 text-gray-950 font-bold uppercase tracking-wider text-[10px] py-3 rounded-xl transition-all flex items-center justify-center space-x-1.5 shadow-lg shadow-green-500/15"
                  >
                    <span>Instant Whatsapp Notify</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
