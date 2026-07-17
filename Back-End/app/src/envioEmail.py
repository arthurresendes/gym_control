from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
from dotenv import load_dotenv

load_dotenv()

def enviar_email(destinatario: str, assunto: str, html: str):
    message = Mail(
        from_email=os.getenv("EMAIL"),
        to_emails=destinatario,
        subject=assunto,
        html_content=html
    )
    sg = SendGridAPIClient(os.getenv("SENHA"))
    sg.send(message)