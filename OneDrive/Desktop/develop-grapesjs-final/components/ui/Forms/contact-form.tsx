import { ContactUserFormSchema } from '@/utils/constants'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form'
import { InputShadcnui } from '../InputShadcnui'
import { ButtonSchadcnui } from '../ButtonSchadcnui'
import Loading from '@/components/ui/loading'

type Props = {
  title: string
  subTitle: string
  apiCall: (values: z.infer<typeof ContactUserFormSchema>) => any // eslint-disable-line @typescript-eslint/no-explicit-any
}

const ContactForm = ({ apiCall, subTitle, title }: Props) => {
  const form = useForm<z.infer<typeof ContactUserFormSchema>>({
    mode: 'onChange',
    resolver: zodResolver(ContactUserFormSchema),
    defaultValues: {
      name: '',
      email: ''
    }
  })
  const isLoading = form.formState.isLoading

  //CHALLENGE: I want to create tags for each leads that comes from the form

  return (
    <Card className='w-[500px] max-w-[500px]'>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{subTitle}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(apiCall)}
            className='flex flex-col gap-4'
          >
            <FormField
              disabled={isLoading}
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <InputShadcnui placeholder='Name' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              disabled={isLoading}
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <InputShadcnui
                      type='email'
                      placeholder='Email'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <ButtonSchadcnui
              className='mt-4'
              disabled={isLoading}
              type='submit'
            >
              {form.formState.isSubmitting ? <Loading /> : 'Get a free quote!'}
            </ButtonSchadcnui>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default ContactForm
