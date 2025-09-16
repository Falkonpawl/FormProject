import { Form, Input, Button, Typography, message } from "antd"
import { useState } from "react"
import axios from "axios"

interface FormValues {
  name: string
  phone: string
  message: string
}

function FormPage() {
  const [form] = Form.useForm<FormValues>()
  const [loading, setLoading] = useState(false)

  const [messageApi, contextHolder] = message.useMessage()

  const onFinish = async (values: FormValues) => {
    setLoading(true)
    try {
      await axios.post("http://localhost:4000/api/messages", values)

      messageApi.success("Форма успешно отправлена!")
      form.resetFields()
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        messageApi.error(
          `Ошибка: ${err.response.data.error || "Попробуйте позже."}`
        )
      } else {
        messageApi.error("Ошибка при отправке формы. Попробуйте позже.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "10vh",
      }}
    >
      {contextHolder}

      <Typography.Title level={2}>Заполните форму</Typography.Title>

      <Form
        form={form}
        name="userForm"
        layout="vertical"
        onFinish={onFinish}
        style={{ width: "100%", maxWidth: 400 }}
        validateTrigger="onSubmit"
      >
        <Form.Item
          label="Имя"
          name="name"
          rules={[
            { required: true, message: "Введите имя" },
            { min: 2, message: "Имя должно содержать минимум 2 символа" },
          ]}
        >
          <Input placeholder="Ваше имя" />
        </Form.Item>

        <Form.Item
          label="Телефон"
          name="phone"
          required
          rules={[
            {
              validator: (_, value) => {
                if (!value) return Promise.reject("Введите телефон")
                const pattern = /^(\+375|80)\d{9}$/
                return pattern.test(value)
                  ? Promise.resolve()
                  : Promise.reject("Введите корректный белорусский номер")
              },
            },
          ]}
        >
          <Input placeholder="+375XXXXXXXXX или 80XXXXXXXXX" />
        </Form.Item>

        <Form.Item
          label="Сообщение"
          name="message"
          rules={[
            { required: true, message: "Введите сообщение" },
            { min: 2, message: "Сообщение должно содержать минимум 2 символа" },
          ]}
        >
          <Input.TextArea placeholder="Ваше сообщение..." rows={4} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Отправить
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}

export default FormPage
