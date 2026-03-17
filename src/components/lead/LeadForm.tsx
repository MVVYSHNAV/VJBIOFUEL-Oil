import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function LeadForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    volume: '',
    product: 'LDO',
    project: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        volume: '',
        product: 'LDO',
        project: ''
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (status === 'success') {
    return (
      <div className="glass-card p-12 text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h3 className="heading-md text-foreground mb-4">Inquiry Received</h3>
        <p className="body-md text-muted-foreground mb-8">
          Thank you for reaching out. Our industrial team will analyze your requirements 
          and contact you within 24 hours with a competitive quote.
        </p>
        <button 
          onClick={() => setStatus('idle')}
          className="body-sm uppercase tracking-widest text-primary border-b border-primary hover:text-gold-light hover:border-gold-light transition-all"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 md:p-12 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <h3 className="heading-md text-foreground mb-2">Request Industrial Quote</h3>
        <p className="body-sm text-muted-foreground mb-10">
          Complete the form below to receive detailed pricing and technical datasheets.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="body-xs uppercase tracking-widest text-foreground font-semibold">
                Full Name
              </label>
              <input
                required
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="body-xs uppercase tracking-widest text-foreground font-semibold">
                Work Email
              </label>
              <input
                required
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors"
                placeholder="john@company.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="company" className="body-xs uppercase tracking-widest text-foreground font-semibold">
                Company Name
              </label>
              <input
                required
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors"
                placeholder="Industrial Corp"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="volume" className="body-xs uppercase tracking-widest text-foreground font-semibold">
                Monthly Volume (kL)
              </label>
              <input
                required
                type="text"
                id="volume"
                name="volume"
                value={formData.volume}
                onChange={handleChange}
                className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors"
                placeholder="e.g. 50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="product" className="body-xs uppercase tracking-widest text-foreground font-semibold">
              Primary Product of Interest
            </label>
            <select
              id="product"
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors"
            >
              <option value="LDO">Light Diesel Oil (LDO)</option>
              <option value="Biofuel">Sustainable Biofuel</option>
              <option value="Both">Both Products</option>
              <option value="Other">Custom Energy Solution</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="project" className="body-xs uppercase tracking-widest text-foreground font-semibold">
              Project Description / Specific Requirements
            </label>
            <textarea
              id="project"
              name="project"
              value={formData.project}
              onChange={handleChange}
              rows={4}
              className="w-full bg-secondary/30 border border-border/50 rounded-sm px-4 py-3 text-foreground body-sm focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Tell us about your application requirements..."
            />
          </div>

          <button
            disabled={status === 'submitting'}
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-8 py-5 rounded-sm bg-primary text-primary-foreground body-sm uppercase tracking-widest font-semibold hover:bg-gold-light transition-all duration-300 disabled:opacity-70"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Generate Your Quote
                <Send className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
          
          <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
            <AlertCircle className="w-3 h-3" />
            <span className="text-[10px] uppercase tracking-wider">Your data is secured under industrial privacy protocols.</span>
          </div>
        </form>
      </div>
    </div>
  );
}
