import { Box, Text, TextInput } from '@mantine/core';
import React, { useState } from 'react';
import { useForm } from '@mantine/form';
import { pages } from 'public/assets/contentJson';
import ButtonComponent from './button/Button';

export default function NewsletterInput({ source, newsletter, mt }) {
  const [send, setSend] = useState(false);
  const form = useForm({
    initialValues: {
      email: '',
    },
    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => {
        if (!value) return pages?.newsletter?.empty_validate;
        if (
          !value
            .toLowerCase()
            .match(
              /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            )
        ) {
          return pages?.newsletter?.validate;
        }

        return null;
      },
    },
  });
  const handleSubmit = async (values) => {
    const userDetails = {
      email: values.email,
      attributes: {
        affilio: true,
      },
    };
    try {
      await window?.Intk('updateProfile', userDetails);
      await window?.Intk('sendEvent', {
        eventName: 'newsletter',
        eventData: {
          'site-position': source,
          email: values.email,
          source: 'affilio',
        },
      });
      form.reset();
      setSend(false);
    } catch (error) {
      console.error('Error during form submission:', error);
    } finally {
      setSend(true);
      const sending = setInterval(() => {
        setSend(false);
        clearInterval(sending);
      }, 1500);
    }
  };
  return (
    <>
      <Box mt={mt} h="unset">
        <Text component="span" color="white" fw="900">
          {newsletter?.title}
        </Text>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Text component="p" c="gray.2" mt="xl" fw="800">
            {newsletter?.caption}
          </Text>
          <Box className="newsletter-section">
            <TextInput
              variant="unstyled"
              mt="xl"
              //label={demo?.company_email?.title}
              placeholder={newsletter?.email_placeholder}
              {...form.getInputProps('email')}
              className="newsletter-input"
            />

            <ButtonComponent
              size="sm"
              actionType="submit"
              type="primary"
              title={send ? 'ارسال شد' : newsletter?.button}
            />
          </Box>
        </form>
      </Box>
    </>
  );
}
