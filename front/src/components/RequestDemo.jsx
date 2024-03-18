import React, { useContext } from 'react';
import Layout from '@/components/LayoutComponent';
import { useForm, isNotEmpty } from '@mantine/form';
import { useId } from '@mantine/hooks';
import { ModalWithReducer } from '@/context/ModalProvider';
import {
  Grid,
  //Title,
  //Text,
  Input,
  TextInput,
  Box,
  //Select,
  Textarea,
} from '@mantine/core';
// import PhoneInput from "react-phone-input-2";
import 'react-phone-input-2/lib/style.css';
//import { Fade } from 'react-reveal';
// import { IconArrowLeft } from '@tabler/icons-react';
import { IMaskInput } from 'react-imask';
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

  const id = useId();

  const form = useForm({
    initialValues: {
      fullName: '',
      // firstName: '',
      // lastName: '',
      // jobTitle: '',
      // companyName: '',
      companyEmail: '',
      contactNumber: '',
      // industry: '',
      // country: '',
      // monthlyActiveUser: '',
      // hearAbout: '',
      message: '',
      //agree: false,

      //validateInputOnChange: true,
    },
    validate: {
      fullName: (value) =>
        value.length < 2 ? `${demo?.full_name?.validate}` : null,
      message: (value) => {
        if (!value) {
          return demo?.message?.validate;
        }
      },
      //  firstName: (value) =>
      // value.length < 2 ? `${demo?.first_name?.validate}` : null,
      // lastName: (value) =>
      //   value.length < 2 ? `${demo?.last_name?.validate}` : null,
      // jobTitle: (value) =>
      //   value.length < 2 ? `${demo?.job_title?.validate}` : null,
      // companyName: (value) =>
      //   value.length < 1 ? `${demo?.company_name?.validate}` : null,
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
        return value?.length !== 11 ||
          convertNumbers2English(value)?.match(/[^$,.\d]/)
          ? demo?.contact_number?.validate
          : null;
      },
      industry: isNotEmpty(`${demo?.dropdown?.validate}`),
    },
  });

  const handleSubmit = (values) => {
    //values.preventDefault();
    console.log('handle', values?.fullName);
    const userId = convertNumbers2English(values?.contactNumber)?.replace(
      0,
      '',
    );
    const userDetails = {
      userId: userId,
      fullName: values?.fullName,
      email: values?.companyEmail,
      phone: `+98${userId}`,
      message: values?.message,
      attributes: {
        affilio: true,
      },
    };
    console.log('userDetails', values?.fullName, userDetails);
    window?.Intk('login', userDetails);
    window?.Intk('sendEvent', {
      eventName: 'contactUs-message',
      eventData: {
        'site-position': source,
        source: 'affilio',
      },
    });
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
            <form
              //onSubmit={form.onSubmit(handleSubmit)}
              //onSubmit={handleSubmit}
              //onSubmit={form.onSubmit(handleSubmit)}
              onSubmit={(e) => {
                console.log('test');
                e.preventDefault();
                //form.onSubmit();
                form.onSubmit();
                //console.log(form.validate.'form.validate')
                // form.onSubmit((values)=>(values))
                //console.log('original values', form.values);
                handleSubmit(form.values);
              }}
              // onSubmit={form.onSubmit((values) => { setSubmittedValues(values)})}
            >
              <Grid gutter="xl">
                <Grid.Col xs={12} sm={12} md={6} lg={4} xl={4}>
                  <TextInput
                    label={demo?.full_name?.title}
                    {...form.getInputProps('fullName')}
                    withAsterisk
                  />
                </Grid.Col>
                <Grid.Col xs={12} sm={12} md={6} lg={4} xl={4}>
                  <Input.Wrapper
                    id={id}
                    label={demo?.contact_number?.title}
                    error={form.getInputProps('contactNumber').error}
                    required
                  >
                    <Input
                      dir="ltr"
                      component={IMaskInput}
                      mask="***********"
                      //mask="{\0}**********"
                      skipInvalid={false}
                      {...form.getInputProps('contactNumber')}
                      id={id}
                    />
                  </Input.Wrapper>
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
