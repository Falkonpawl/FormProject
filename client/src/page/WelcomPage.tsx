import { Typography, Button } from "antd"
import { useNavigate } from "react-router"

function WelcomePage() {
  const navigation = useNavigate()

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "20vh",
      }}
    >
      <Typography.Title level={2}>
        Добро пожаловать!
      </Typography.Title>
      <Typography.Paragraph >
        Для дальнейших действий отправьте форму
      </Typography.Paragraph>
      <Button type="primary" size="large" onClick={() => navigation("/form")}>
        Далее
      </Button>
    </div>
  )
}

export default WelcomePage