# Zápisky

Zápisky je maturitní projekt a zároveň volně přístupná online sociální platforma pro ukládání studijních materiálů na jednotném serveru ze všech různých předmětů jako třeba matematika, fyzika, biologie, čeština, angličtina a mnoho dalších.

Backend využívá Python s FastAPI a MySQL. Frontend je postavený na NodeJS.

### Účel

Tento projekt míří ke zlepšení vzdělaní a lepšího chápání učiva prostřednictvím vytvoření místa pro komunitu studentů, jenž si budou sdílet, vysvětlovat a diskutovat.

Projekt je určený pro učitele a studenty Gymnázia Lanškroun a jakékoliv nadšence vzdělávání všeho druhu.

<<<<<<< HEAD
### Instalace

Před instalací zkontrolujte, zda-li je Python na vašem zařízení nainstalovaný. Dá se to zjistit otevřením příkazového řádku (pokud máte Windows) nebo terminálu (pokud máte MacOS nebo Linux) a napsaním následujícího příkazu:
=======
### Instalace backendu a frontendu

Před instalací zkontrolujte, zda-li je Python na Vašem zařízení nainstalovaný. Dá se to zjistit otevřením příkazového řádku (pokud máte Windows) nebo terminálu (pokud máte MacOS nebo Linux) a napsaním následujícího příkazu:
>>>>>>> devel

```Shell
python --version
```

Pokud se zobrazí zpráva jako třeba "Python 3.8.10", znamená to, že Python je správně nainstalovaný. Objeví-li se chybová hláška, Python není nainstalovaný. Přejděte na [oficialní stránku](https://www.python.org/downloads/) a stáhněte si jej.

Jakmile je Python nainstalovaný, musíte zkontrolovat jestli pip je nainstalovaný. Obvykle je pip předinstalovaný s Python ale nikdy si nemůžeme být jistí. Stejně jako pro Python, napište následující příklad:

```Shell
pip --version
```

Zobrazí-li se zpráva jako třeba "pip 20.0.2 from /usr/lib/python3/dist-packages/pip (python 3.8)" znamená to, že je stažený. Jestli není stažený, přejděte na [tento odkaz ](https://pip.pypa.io/en/stable/installation/)a následujte instrukce pro stažení.

Dále je potřeba zkontrolovat jestli Git je stažený. Proveďte tak následujícím příkazem:

```Shell
git --version
```

Není-li git nainstalovaný, instalujte jej pomocí [této stránky](https://git-scm.com/install/).

Pokud jste ve všem uspěli, jste připraveni zahájit instalaci Zápisků.

Nejprve si vyberte lokaci, kde chcete mít Zápisky instalované a poté přejděte na lokaci příkazem:

```Shell
cd <UMÍSTĚNÍ LOKACE>
```

Pokračujte naklonovaním našeho Git repozitáře zadáním příkazu:

```Shell
<<<<<<< HEAD
git clone -b main --single-branch --depth 1 https://github.com/LGdrak/Zapisky.git
=======
sudo git clone -b main --single-branch --depth 1 https://github.com/LGdrak/Zapisky.git
>>>>>>> devel
```

#### Pro Windows

```Shell
cd Zapisky\backend

<<<<<<< HEAD
python -m venv env

env\Scripts\activate
=======
python -m venv venv

venv\Scripts\activate
>>>>>>> devel

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

winget install OpenJS.NodeJS.LTS

<<<<<<< HEAD
cd ..\frontend

npm install

cd ..\backend\app
=======
set "PATH=%PATH%;C:\Program Files\nodejs\ "

setx PATH "%PATH%;C:\Program Files\nodejs\ "

cd ..\frontend

npm install
>>>>>>> devel
```

#### Pro Linux (Red-based distra)

```Shell
cd Zapisky/backend

<<<<<<< HEAD
python -m venv env

source env/bin/activate
=======
python -m venv venv

source venv/bin/activate
>>>>>>> devel

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

sudo dnf install nodejs

cd ../frontend

npm install
<<<<<<< HEAD

cd ../backend/app
```

#### Pro macOS
=======
```

#### Pro macOS

```Shell
cd Zapisky\backend

python -m venv venv

venv\Scripts\activate

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

winget install OpenJS.NodeJS.LTS

cd ../frontend

brew install node
```

## Instalace databáze

Pokud nemáte ještě databázi MySQL nainstalované, následujte tento postup:

Stáhněte si nejnovější verzi MySQL Community Server na Váš operační systém zde: [dev.mysql.com/downloads/mysql/8.0.html](https://dev.mysql.com/downloads/mysql/8.0.html)

Poznámka: Při instalaci budete mít různé možnosti. Vyberte následovně:

Vyberte Typ Nastavení (Choose Setup Type): **Complete**
>>>>>>> devel

```Shell
cd Zapisky\backend

<<<<<<< HEAD
python -m venv env

env\Scripts\activate

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

winget install OpenJS.NodeJS.LTS

cd ../frontend

brew install node

cd ../backend/app
```

=======
Dále budete přesměrování do MySQL konfigurátoru (MySQL Configurator):

Při vybírání hesla si heslo zapište. Bude to potřeba později.

(Můžete rovněž následovat tento video návod: [www.youtube.com/watch?v=gZ4eccByFJk](https://www.youtube.com/watch?v=gZ4eccByFJk))


Pokračujte stáhnutím nejnovější verze MySQL Workbench zde: [dev.mysql.com/downloads/workbench](https://dev.mysql.com/downloads/workbench/)

Po otevření aplikace a kliknutí tlačítka + v pravé horní části obrazovky by se mělo objevit toto okno.

![1797275925439](image/README/1797275925439.png)

Vyplňte jej tak jak je na obrázku a klikněte OK.

Otevřete si spojení s databází a do prázdné bílé stránky napište:

```MySQL
CREATE DATABASE Zapisky;
```

![1797276328421](image/README/1797276328421.png)

Vpravo nahoře klikněte na tlačítko Run.

Vlevo se po obnovení nabídky schémat (Schemas) objeví Zapisky. Tímto je instalace dokončena.

## Časté problémy

### Windows

Při zadání příkazu:

```Shell
sudo git clone -b main --single-branch --depth 1 https://github.com/LGdrak/Zapisky.git
```

se může objevit chybová hláška o tom, že sudo není povolené. Zajděte do nastavení a povolte sudo akce.

Další problémem může být, že se server spustí, ale v prohlížeči pod zadanou IP adresou se nic nenačte.

Místo adresy:

```
http://0.0.0.0:8000
```

přejděte na adresu:

```
http://localhost:8000
```

### Obecně

V případě, že při tvorbě databáze se objevuje chybová hláška:

```
MySQL Error (1193): Unknown system variable 'explain_json_format_version'
```

Je nejpravděpodobnější, že MySQL má kolizi s dalšími rozhraními pro databáze, třeba MariaDB. V tom případě doporučujeme MariaDB kompletně odinstalovat spolu s MySQL a instalaci zahájit znova.

Další přoblémem bývá:

```
Connection Error: Can't connect to MySQL server on 'localhost:3306' (111)
```

nebo

```
Access Denied for User 'root'@'localhost' (using password: YES/NO)
```

V tomto případě je třeba si nastavit nové heslo pro databázi. Toho lze dosáhnout následovně (příkaz zatím jen pro Linux):

```Shell
sudo systemctl set-environment MYSQLD_OPTS="--skip-grant-tables --skip-networking"
mysql -u root
select user(), current_user();
ALTER USER 'root'@'localhost' IDENTIFIED BY <VAŠE HESLO>
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY <VAŠE HESLO>
exit
systemctl stop mysqld
sudo systemctl unset-environment MYSQLD_OPTS
systemctl start mysqld
```

Heslo si pozaznamejte a dobře pamatujte, bude to Vaším klíčem k databázi.

Toto heslo je potřeba změnit i v config souboru, který se dá nalézt na místě:

```
Zapisky/backend/app/config.ini
```

Heslo tam zadejte bez uvozovek.

Musíte i následně přepsat následující konfiguraci:

```
DATABASE_URL = <NĚJAKÁ URL ADRESA DATABÁZE>
```

na:

```
DATABASE_URL =
```

aby systém správně detekoval změnu URL adresy a aby se nová URL adresa mohla správně vygenerovat.

Následně config.ini nezapomeňte uložit.

## Oprava práv ve frontendu

Pokud vám nejde spustit frontend a příkaz npm install bylo potřeba spustit se sudo.
Použijte tento příkaz s cestou do frontend directory:
```
sudo chown -R $USER:$USER /path_to_Zapisky_directory/Zapisky/frontend/
```
Niní by npm run dev měl fungovat.

## Spuštění

>>>>>>> devel
Po dokončení instalace lze backend Zapisků spustit z cesty Zapisky/backend/app příkazem:

```Shell
fastapi run main.py
```

Frontend jde spustit z cesty Zapisky/frontend příkazem:

```Shell
npm run dev
```
