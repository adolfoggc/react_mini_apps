import Form from 'next/form'
import LabelAndField from './LabelAndField'
import SubmitButton from "@/app/components/SubmitButton"

export default function LoginPage() {
  //todo align spacing for both LabelAndField components
  return (
    <>
      <h2>Please, add username and password</h2>
      <h3>Data will be stored in Local Storage since I don't want to implement a full backend for now</h3>
      <Form action="/api/auth_app" className="grid grid-row mt-3">
        <LabelAndField label="username" field_type="text"/>
        <LabelAndField label="password" field_type="password"/>
        <SubmitButton />
      </Form>
    </>
  )
}
