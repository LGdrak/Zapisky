import getpass
import smtplib
import config_parser

smtp = smtplib.SMTP(config_parser.config.read("AUTOMATED_EMAIL", "HOST"), config_parser.config.read("AUTOMATED_EMAIL", "PORT"))
#

def initialize():
    smtp.connect()
    
    print("[Automated Email] Echoing the server...")
    status, response = smtp.ehlo()
    print(f"[Automated Email] Server echoed: {status_code} {response}")

    print("[Automated Email] Startingt TLS connection...")
    status, response = smtp.starttls()
    print(f"[Automated Email] TLS connection: {status_code} {response}")

    print("[Automated Email] Logging in...")
    PASSWORD = getpass.getpass("[Automated Email] Enter password: ")
    status, response = smtp.login(config_parser.config.read("AUTOMATED_EMAIL", "EMAIL"), PASSWORD)
    print(f"[Automated Email] Login: {status_code} {response}")


def send(email: str, message: str):
    smtp.sendmail(config_parser.config.read("AUTOMATED_EMAIL", "EMAIL"), email, message)















