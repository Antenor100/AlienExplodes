# AlienExplodes (Bomberman)

Projeto Integrador 2 — Clone do Bomberman desenvolvido pelo grupo **Antenor, José, Pedro e Spilberg** (IFTM Uberlândia Centro).

O jogo foi construído exclusivamente com **HTML, CSS, JavaScript (Vanilla)** no frontend e **Java Servlets** no backend, rodando sobre **Apache Tomcat 9**.

---

## Pré-requisitos

| Ferramenta | Versão mínima |
|------------|--------------|
| Java JDK   | 8            |
| Maven      | 3.x          |
| Apache Tomcat | 9.x       |

Certifique-se de que `java`, `javac` e `mvn` estão disponíveis no PATH antes de continuar.

---

## Passo a passo para rodar

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd AlienExplodes
```

### 2. Compile e gere o WAR

```bash
mvn clean package
```

O arquivo gerado ficará em:

```
target/AlienExplodes.war
```

### 3. Faça o deploy no Tomcat
Baixe o tomcat 9

```bash
mkdir -p ~/development/tools/tomcat
wget https://downloads.apache.org/tomcat/tomcat-9/v9.0.115/bin/apache-tomcat-9.0.115.tar.gz
tar -xzf apache-tomcat-9.0.115.tar.gz
cd apache-tomcat-9.0.115/bin
chmod +x *.sh
./startup.sh
```

Entre no arquivo config.xml e troque a porta de 8080 para 9090 para evitar conflitos com outros serviços

Copie o WAR para a pasta `webapps` do seu Tomcat:

```bash
cp target/AlienExplodes.war /caminho/para/tomcat/webapps/
```

### 4. Inicie o Tomcat

```bash
/caminho/para/tomcat/bin/startup.sh       # Linux/macOS
/caminho/para/tomcat/bin/startup.bat      # Windows
```

### 5. Acesse o jogo

Abra o navegador e acesse:

```
http://localhost:9090/AlienExplodes
```

---

## Usando o Eclipse (alternativa ao Maven + Tomcat manual)

1. Importe o projeto: **File → Import → Existing Maven Projects**
2. Selecione a pasta raiz do repositório
3. Adicione um servidor **Tomcat 9** em **Servers**
4. Clique com o botão direito no projeto → **Run As → Run on Server**
5. Acesse `http://localhost:9090/AlienExplodes`

---

## Fluxo do jogo

1. **Cadastro / Login** — crie uma conta na tela inicial
2. **Escolha a dificuldade** — Fácil, Médio ou Difícil
3. **Jogue** — destrua todos os blocos destrutíveis para abrir o portal e avançar de fase
4. **Ranking** — sua melhor pontuação é salva automaticamente

---

## Controles

| Tecla | Ação |
|-------|------|
| ↑ ↓ ← → | Mover o personagem |
| Espaço | Colocar bomba |

---

## Power-ups

| Power-up | Efeito |
|----------|--------|
| Velocidade | Aumenta a velocidade de movimento |
| Bomba | Aumenta o limite de bombas simultâneas |
| Fogo | Aumenta o alcance da explosão |
| Downgrade | Reduz temporariamente a velocidade (10s) |

---

## Tecnologias

- **Backend:** Java 8, Java Servlets, Apache Tomcat 9, Maven, json-simple
- **Frontend:** HTML5, CSS3, JavaScript ES6 (Vanilla)
- **Persistência:** Arquivos JSON no servidor
