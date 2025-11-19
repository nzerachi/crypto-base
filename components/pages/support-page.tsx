import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HelpCenter } from "@/components/support/help-center"
import { ContactForm } from "@/components/support/contact-form"

export function SupportPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">🆘 Support</h1>
        <div className="text-sm text-muted-foreground">Get help and contact support</div>
      </div>

      <Tabs defaultValue="help" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="help">Help Center</TabsTrigger>
          <TabsTrigger value="contact">Contact Us</TabsTrigger>
        </TabsList>

        <TabsContent value="help" className="space-y-6">
          <HelpCenter />
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <div className="max-w-2xl">
            <ContactForm />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
