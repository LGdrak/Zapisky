import configparser
from pathlib import Path



def initiate_cofig_parser() -> configparser.ConfigParser:
    """
    Initiates a config parser and reads from a config file.
    """

    config: configparser.ConfigParser = configparser.ConfigParser()
    config.read(f"{Path(__file__).parent}/config.ini")
    return config


def generate_databse_url() -> str:
    """
    Generates a database URL based off of config values.
    """

    username: str = config.get("DATABASE", "USERNAME")
    password: str = config.get("DATABASE", "PASSWORD")
    host: str = config.get("DATABASE", "HOST")
    port: str = config.get("DATABASE", "PORT")
    DB_name: str = config.get("DATABASE", "DB_NAME")

    return f"mysql+pymysql://{username}:{password}@{host}:{port}/{DB_name}"


def update_config() -> None:
    """
    Updates the config file to have updated values.
    """

    with open("config.ini", 'w') as configfile:
        config.write(configfile)

def run() -> None:
    # Check whether a custom DATABASE_URL has been provided and generate one if not.
    if config.get("DATABASE", "DATABASE_URL") == "":
        config.set("DATABASE", "DATABASE_URL", generate_databse_url())
        update_config()

config = initiate_cofig_parser()

if __name__ == "__main__":
    run()

import configparser
from pathlib import Path



def initiate_cofig_parser() -> configparser.ConfigParser:
    """
    Initiates a config parser and reads from a config file.
    """

    config: configparser.ConfigParser = configparser.ConfigParser()
    config.read(f"{Path(__file__).parent.parent.parent}/config.ini")
    return config


def generate_databse_url() -> str:
    """
    Generates a database URL based off of config values.
    """

    username: str = config.get("DATABASE", "USERNAME")
    password: str = config.get("DATABASE", "PASSWORD")
    host: str = config.get("DATABASE", "HOST")
    port: str = config.get("DATABASE", "PORT")
    DB_name: str = config.get("DATABASE", "DB_NAME")

    return f"mysql+pymysql://{username}:{password}@{host}:{port}/{DB_name}"


def update_config() -> None:
    """
    Updates the config file to have updated values.
    """

    with open("config.ini", 'w') as configfile:
        config.write(configfile)

def run() -> None:
    # Check whether a custom DATABASE_URL has been provided and generate one if not.
    if config.get("DATABASE", "DATABASE_URL") == "":
        config.set("DATABASE", "DATABASE_URL", generate_databse_url())
        update_config()

config = initiate_cofig_parser()

if __name__ == "__main__":
    run()
