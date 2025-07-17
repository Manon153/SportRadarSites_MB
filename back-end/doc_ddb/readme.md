Gérer nos base de donnée : 
# coter front 
⚠️⚠️⚠️ : ne pas toucher au shémas de la ddb sans communiquer avec jb sinon sa seras la merde même pour des fautes d'orthographe


# premier lancements
```bash
# premier lancement
cd back-end/doc_ddb
git clone https://github.com/drawdb-io/drawdb
cd drawdb
npm install 
npm run dev
```

# commander le programme une fois installer 
```bash
# lancer le logicielle de ddb
cd back-end/doc_ddb/drawdb
npm run dev
```

# Avoir la dernier db : 
- importer le fichier : SportRadar_ddb_xxxx-xx-xxxxx_xx_xx.xxxx.json


# A savoir : 
- importer le fichier json de la ddb 
- le shémas ne pas être parfaitement exporter en sql
- pour crée un lien propre on part du fk vers la clés d'origine

```textplain
fk_.... ---> id

```

