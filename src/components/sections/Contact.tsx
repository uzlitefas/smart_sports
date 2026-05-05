import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import {
  Mail,
  MapPin,
  Send,
  GripHorizontal,
} from "lucide-react";

const formSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Ism kamida 2 ta belgidan iborat bo‘lishi kerak" }),
  email: z.string().email({ message: "To‘g‘ri email kiriting" }),
  subject: z
    .string()
    .min(5, { message: "Mavzu kamida 5 ta belgidan iborat bo‘lishi kerak" }),
  category: z.string().min(1, { message: "Kategoriya tanlang" }),
  message: z
    .string()
    .min(10, { message: "Xabar kamida 10 ta belgidan iborat bo‘lishi kerak" }),
});

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      category: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    setTimeout(() => {
      console.log(values);
      setIsSubmitting(false);
      form.reset();

      toast({
        title: "Xabar yuborildi!",
        description: "Tez orada siz bilan bog‘lanamiz.",
      });
    }, 1500);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 pt-30 container mx-auto px-6 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl text-foreground font-bold tracking-tight mb-3">
              Biz bilan bog‘laning
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sport platforma bo‘yicha savol, taklif yoki muammo bo‘lsa, bizga
              yozing. Jamoamiz sizga tez yordam beradi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* FORM */}
            <div className="lg:col-span-2">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
                <CardHeader>
                  <CardTitle>Sport bo‘yicha xabar yuborish</CardTitle>
                </CardHeader>

                <CardContent>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Ism</FormLabel>
                              <FormControl>
                                <Input placeholder="Ismingiz" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="email@gmail.com"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mavzu</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Sport bo‘yicha savol"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Kategoriya</FormLabel>
                              <Select
                                onValueChange={field.onChange}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Kategoriya tanlang" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="support">
                                    Texnik yordam
                                  </SelectItem>
                                  <SelectItem value="billing">
                                    To‘lov
                                  </SelectItem>
                                  <SelectItem value="feedback">
                                    Takliflar
                                  </SelectItem>
                                  <SelectItem value="partnership">
                                    Hamkorlik
                                  </SelectItem>
                                  <SelectItem value="other">Boshqa</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Xabar</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Sport bo‘yicha muammo yoki savolingizni yozing..."
                                className="min-h-[150px] resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          className="esports-gradient"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <GripHorizontal className="mr-2 h-4 w-4 animate-spin" />
                              Yuborilmoqda...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              Yuborish
                            </>
                          )}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* CONTACT INFO */}
            <div>
              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="h-5 w-5 mr-2" />
                    Kontakt
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium">Sport qo‘llab-quvvatlash</h4>
                    <a
                      href="mailto:support@smartsport.com"
                      className="text-accent hover:underline"
                    >
                      support@smartsport.com
                    </a>
                    <p className="text-sm text-muted-foreground">
                      24 soat ichida javob
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium">Hamkorlik</h4>
                    <a
                      href="mailto:partnerships@smartsport.com"
                      className="text-accent hover:underline"
                    >
                      partnerships@smartsport.com
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Sport hamkorliklari uchun
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium">Media</h4>
                    <a
                      href="mailto:press@smartsport.com"
                      className="text-accent hover:underline"
                    >
                      press@smartsport.com
                    </a>
                    <p className="text-sm text-muted-foreground">
                      Sport yangiliklari va media
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/50 bg-card/50 backdrop-blur-md shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Manzil
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p>
                    SmartSport Sport Markazi
                    <br />
                    123 Sport Avenue
                    <br />
                    Toshkent, O‘zbekiston
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
