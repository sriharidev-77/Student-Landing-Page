import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const schema = yup.object({
  fullName: yup.string().trim().required("Full name is required").max(100),
  whatsapp: yup.string().trim().required("WhatsApp number is required").matches(/^[0-9]{10}$/, "Enter a valid 10-digit number"),
  email: yup.string().trim().email("Enter a valid email").required("Email is required").max(255),
  school: yup.string().trim().required("School name is required").max(150),
  stream: yup.string().required("Please select your stream"),
});

type FormData = yup.InferType<typeof schema>;

const RegistrationSection = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success("Registration successful! We'll contact you shortly.");
    reset();
    console.log("Registration data:", data);
  };

  return (
    <section id="register" className="py-20 md:py-28 bg-gradient-to-br from-[hsl(220,70%,12%)] to-[hsl(240,55%,20%)]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-3">
              Secure Your Admission
            </h2>
            <p className="text-primary-foreground/60 text-lg">
              Limited seats available. Register now to start your tech journey.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="glass rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div>
              <Label className="text-primary-foreground/80 mb-1.5 block">Full Name</Label>
              <Input {...register("fullName")} placeholder="John Doe" className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/40" />
              {errors.fullName && <p className="text-destructive text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <Label className="text-primary-foreground/80 mb-1.5 block">WhatsApp Number</Label>
              <Input {...register("whatsapp")} placeholder="9876543210" className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/40" />
              {errors.whatsapp && <p className="text-destructive text-xs mt-1">{errors.whatsapp.message}</p>}
            </div>

            <div>
              <Label className="text-primary-foreground/80 mb-1.5 block">Email</Label>
              <Input {...register("email")} type="email" placeholder="you@email.com" className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/40" />
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <Label className="text-primary-foreground/80 mb-1.5 block">School Name</Label>
              <Input {...register("school")} placeholder="Your school name" className="bg-white/10 border-white/20 text-primary-foreground placeholder:text-primary-foreground/40" />
              {errors.school && <p className="text-destructive text-xs mt-1">{errors.school.message}</p>}
            </div>

            <div>
              <Label className="text-primary-foreground/80 mb-1.5 block">+2 Stream</Label>
              <Select onValueChange={(v) => setValue("stream", v, { shouldValidate: true })}>
                <SelectTrigger className="bg-white/10 border-white/20 text-primary-foreground">
                  <SelectValue placeholder="Select your stream" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="science">Science</SelectItem>
                  <SelectItem value="commerce">Commerce</SelectItem>
                  <SelectItem value="vocational">Vocational</SelectItem>
                </SelectContent>
              </Select>
              {errors.stream && <p className="text-destructive text-xs mt-1">{errors.stream.message}</p>}
            </div>

            <Button type="submit" size="lg" disabled={loading} className="w-full text-lg py-6 font-bold glow-pulse rounded-xl">
              {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...</> : <><ShieldCheck className="mr-2 h-5 w-5" /> Secure My Admission</>}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;
