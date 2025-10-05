import React, { useContext } from 'react';
import Layout from '@/components/LayoutComponent';
import { useForm } from '@mantine/form';
//import { useId } from '@mantine/hooks';
import { ModalWithReducer } from '@/context/ModalProvider';
import {
  Grid,
  //Title,
  //Text,
  //Input,
  TextInput,
  Box,
  //Select,
  Textarea,
} from '@mantine/core';
// import PhoneInput from "react-phone-input-2";
//import 'react-phone-input-2/lib/style.css';
//import { Fade } from 'react-reveal';
// import { IconArrowLeft } from '@tabler/icons-react';
import ButtonComponent from '@/components/button/Button';
//import Markdown from '@/components/Markdown';
import Heading from './Heading';

//import Image from 'next/image';

const convertNumbers2English = function (string) {
  return string
    ?.replace(/[\u0660-\u0669]/g, function (c) {
      return c.charCodeAt(0) - 0x0660;
    })
    ?.replace(/[\u06f0-\u06f9]/g, function (c) {
      return c.charCodeAt(0) - 0x06f0;
    });
};

export default function RequestDemo({
  source,
  bg,
  pLayout,
  py,
  demo,
  form_title,
  form_description,
}) {
  const { dispatch } = useContext(ModalWithReducer);
  const form = useForm({
    initialValues: {
      fullName: '',
      companyEmail: '',
      contactNumber: '',
      message: '',
    },
    validate: {
      fullName: (value) =>
        value.length < 2 ? `${demo?.full_name?.validate}` : null,
      message: (value) => {
        if (!value) {
          return demo?.message?.validate;
        }
      },
      companyEmail: (value) => {
        if (
          !value
            .toLowerCase()
            .match(
              /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            )
        ) {
          return demo?.company_email?.validate;
        }

        return null;
      },
      contactNumber: (value) => {
        if (!value) {
          return demo?.contact_number?.validate;
        }
        const englishNumber = convertNumbers2English(value);

        const iranMobileRegex =
          /^(?:\+98|0098|0)?(9(0[1-5]|1[0-9]|2[0-3]|30|3[1-9]|90|91|92|93|94|98|99)\d{7})$/;

        if (!iranMobileRegex.test(englishNumber)) {
          return demo?.contact_number?.validate;
        }
        return null;
      },
    },
  });

  const handleSubmit = async (values) => {
    const submittedAt = new Intl.DateTimeFormat('fa-IR', {
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(new Date());
    const userId = convertNumbers2English(values?.contactNumber)?.replace(
      0,
      '',
    );
    const userDetails = {
      userId: userId,
      firstName: values?.fullName,
      email: values?.companyEmail,
      phone: `+98${userId}`,
      attributes: {
        message: values?.message,
        affilio: true,
        submittedAt: submittedAt,
      },
    };
    if (window?.Intk && typeof window.Intk === 'function') {
      try {
        window.Intk('login', userDetails);
        window.Intk('sendEvent', {
          eventName: 'contact-us-affilio',
          eventData: {
            'site-position': source,
            source: 'affilio',
          },
        });
      } catch (error) {
        console.warn('Intk SDK calls failed:', error);
      }
    } else {
      console.log('Intk SDK not available or analytics not consented');
    }

    const response = await fetch(
      `https://n8n.smartech.ir/webhook/affilio-contact-us`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userDetails),
      },
    );
    if (response.ok) {
      console.log('User details sent to InTrack successfully');
    } else {
      console.error('Failed to send user details to InTrack');
    }
    dispatch({ type: 'SUCCESS' });
    form.reset();
  };
  return (
    <Box
      bg={bg}
      pos="relative"
      py={py ?? '70px'}
      sx={{
        zIndex: '3',
        '@media (max-width: 900px)': {
          paddingTop: '0',
        },
      }}
    >
      <Layout py={pLayout}>
        <Heading title={form_title} description={form_description} />
        <Grid.Col xs={12}>
          <Box pos="relative" className="contact-form">
            <form onSubmit={form.onSubmit(handleSubmit)}>
              <Grid gutter="xl">
                <Grid.Col xs={12} sm={12} md={6} lg={4} xl={4}>
                  <TextInput
                    label={demo?.full_name?.title}
                    {...form.getInputProps('fullName')}
                    withAsterisk
                  />
                </Grid.Col>
                <Grid.Col xs={12} sm={12} md={6} lg={4} xl={4}>
                  <TextInput
                    label={demo?.contact_number?.title}
                    //placeholder="شماره همراه خود را وارد کنید"
                    withAsterisk
                    {...form.getInputProps('contactNumber')}
                  />
                </Grid.Col>
                <Grid.Col xs={12} sm={12} md={6} lg={4} xl={4}>
                  <TextInput
                    sx={{ textAlign: 'left' }}
                    className="email-input"
                    withAsterisk
                    label={demo?.company_email?.title}
                    placeholder={demo?.company_email?.placeholder}
                    {...form.getInputProps('companyEmail')}
                  />
                </Grid.Col>

                <Grid.Col xs={12}>
                  <Textarea
                    label={demo?.message?.title}
                    autosize
                    minRows={10}
                    withAsterisk
                    placeholder={demo?.message?.placeholder}
                    {...form.getInputProps('message')}
                  />
                </Grid.Col>

                <Grid.Col xs={12} py="30px" align="center">
                  <ButtonComponent
                    className="cursor-pointer"
                    type="primary"
                    actionType="submit"
                    title={demo?.submit}
                  />
                </Grid.Col>
              </Grid>
            </form>
          </Box>
        </Grid.Col>
      </Layout>
    </Box>
  );
}
