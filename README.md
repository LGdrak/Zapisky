# Zápisky

Zápisky je maturitní projekt a zároveň volně přístupná online sociální platforma pro ukládání studijních materiálů na jednotném serveru ze všech různých předmětů jako třeba matematika, fyzika, biologie, čeština, angličtina a mnoho dalších.

Backend využívá Python s FastAPI a MySQL. Frontend je postavený na NodeJS.

### Účel

Tento projekt míří ke zlepšení vzdělaní a lepšího chápání učiva prostřednictvím vytvoření místa pro komunitu studentů, jenž si budou sdílet, vysvětlovat a diskutovat.

Projekt je určený pro učitele a studenty Gymnázia Lanškroun a jakékoliv nadšence vzdělávání všeho druhu.

### Instalace

Před instalací zkontrolujte, zda-li je Python na vašem zařízení nainstalovaný. Dá se to zjistit otevřením příkazového řádku (pokud máte Windows) nebo terminálu (pokud máte MacOS nebo Linux) a napsaním následujícího příkazu:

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
git clone -b main --single-branch --depth 1 https://github.com/LGdrak/Zapisky.git
```

#### Pro Windows

```Shell
cd Zapisky\backend

python -m venv env

env\Scripts\activate

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

winget install OpenJS.NodeJS.LTS

set PATH=%PATH%;C:\Program Files\nodejs\

setx PATH "%PATH%;C:\Program Files\nodejs\ "

cd ..\frontend

npm install
```

#### Pro Linux (Red-based distra)

```Shell
cd Zapisky/backend

python -m venv venv

source venv/bin/activate

pip install fastapi "uvicorn[standard]"

pip install "fastapi[standard]"

pip install pymysql

pip install sqlalchemy

sudo dnf install nodejs

cd ../frontend

npm install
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

Po dokončení instalace lze backend Zapisků spustit z cesty Zapisky/backend/app příkazem:

```Shell
fastapi run main.py
```

Frontend jde spustit z cesty Zapisky/frontend příkazem:

```Shell
npm run dev
```
