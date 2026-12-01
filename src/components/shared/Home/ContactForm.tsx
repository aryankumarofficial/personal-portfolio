import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { contact } from "@/lib/data/profile/contact";
import { contactEnabled, sendMessageApi } from "@/lib/api";
import { Contact, contactSchema } from "@/Schema/Contact";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BriefcaseBusiness,
  MailQuestion,
  MessageSquare,
  User2,
} from "lucide-react";
import { useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ContactForm({ packageName }: { packageName?: string }) {
  const attempt = useRef<{ draft: string; id: string } | null>(null);
  const hookform = useForm<Contact>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: packageName
        ? `I’m interested in the ${packageName} package. `
        : "",
    },
    mode: "onSubmit",
    reValidateMode: "onBlur",
  });

  const { isSubmitting } = hookform.formState;

  const onSubmit = async ({ name, email, message, company }: Contact) => {
    try {
      const draft = JSON.stringify([name, email, message, company]);
      if (attempt.current?.draft !== draft) {
        attempt.current = { draft, id: crypto.randomUUID() };
      }
      await sendMessageApi({
        requestId: attempt.current.id,
        name,
        email,
        message,
        company,
      });

      attempt.current = null;
      hookform.reset({ name: "", email: "", company: "", message: "" });
      toast.success("Message sent successfully!");
    } catch {
      hookform.setError("root.delivery", {
        type: "server",
        message: "We couldn’t confirm delivery.",
      });
    }
  };

  if (!contactEnabled) {
    return (
      <a className="underline" href={`mailto:${contact.email}`}>
        Email {contact.email}
      </a>
    );
  }

  return (
    <section className="w-full max-w-xs">
      <form
        noValidate
        id="contact-form"
        onSubmit={hookform.handleSubmit(onSubmit)}
      >
        <FieldGroup>
          <Controller
            name="name"
            control={hookform.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <User2 />
                  </InputGroupAddon>
                  <InputGroupInput
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "name-error" : undefined
                    }
                    readOnly={isSubmitting}
                    id="name"
                    type="text"
                    data-invalid={fieldState.invalid}
                    placeholder="your name"
                    {...field}
                  />
                </InputGroup>
                <FieldError id="name-error">
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />
          <Controller
            name="email"
            control={hookform.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailQuestion />
                  </InputGroupAddon>
                  <InputGroupInput
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "email-error" : undefined
                    }
                    readOnly={isSubmitting}
                    id="email"
                    type="email"
                    data-invalid={fieldState.invalid}
                    placeholder="john@example.com"
                    {...field}
                  />
                </InputGroup>
                <FieldError id="email-error">
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />
          <Controller
            name="company"
            control={hookform.control}
            render={({ field, fieldState }) => (
              <Field className="hidden" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="company">company (Optional)</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <BriefcaseBusiness />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="company"
                    type="text"
                    data-invalid={fieldState.invalid}
                    placeholder="Meta"
                    {...field}
                  />
                </InputGroup>
              </Field>
            )}
          />
          <Controller
            name="message"
            control={hookform.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="message">Message</FieldLabel>
                <InputGroup className="flex justify-center items-center">
                  <InputGroupAddon>
                    <MessageSquare />
                  </InputGroupAddon>
                  <InputGroupTextarea
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid ? "message-error" : undefined
                    }
                    readOnly={isSubmitting}
                    id="message"
                    data-invalid={fieldState.invalid}
                    placeholder="What would you like to build?"
                    {...field}
                  />
                </InputGroup>
                <FieldError id="message-error">
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />

          {hookform.formState.errors.root?.delivery && (
            <p role="alert" className="text-sm">
              {hookform.formState.errors.root.delivery.message} Try sending
              again or email{" "}
              <a className="underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </p>
          )}
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Sending…" : "Send message"}
          </Button>
        </FieldGroup>
      </form>
    </section>
  );
}
