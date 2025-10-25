const sequelize = require("../config/database");
const Seleccion = require("../models/seleccion");
const Jugador = require("../models/jugador");

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log("BD sincronizada ✅");

    const colombia = await Seleccion.create({
      pais: "Colombia",
      confederacion: "CONMEBOL",
      campeonatos: 0,
      escudo_url: "https://imagenes.eltiempo.com/files/image_652_366/uploads/2023/06/29/649e0c13ae6f9.png"
    });

    const argentina = await Seleccion.create({
      pais: "Argentina",
      confederacion: "CONMEBOL",
      campeonatos: 3,
      escudo_url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi80haNODLSJBEzax71cvre4_CLubr8lMMGtrlTW1djfo4IhLLS6frx-LwNZ5fPw5agxJVAOQLYIAVPDi40AWtTLBSma0RDjT4Hlo6rOen_h31Bjrw27cBZclZAmsSrcPUUj3D-dt2A_P9BShNjUaAOALfxtOlFt0QdWLN623qgpXhS8xdWXJGdZ9yU/s512/Argentina.png"
    });

    const espana = await Seleccion.create({
      pais: "España",
      confederacion: "UEFA",
      campeonatos: 1,
      escudo_url: "https://tse3.mm.bing.net/th/id/OIP.XPkiZMtGyBPYkORgllz22gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
    });

    await Jugador.bulkCreate([
      {
        nombre: "Luis Díaz",
        edad: 28,
        club: "Bayern Munich",
        dribling: 90,
        velocidad: 94,
        regate: 92,
        tiro: 82,
        pase: 78,
        fisico: 85,
        url_imagen: "https://elperiodicodeportivo.com.co/wp-content/uploads/2023/09/r877220_1296x729_16-9-1.jpg",
        seleccion_id: colombia.id
      },
      {
        nombre: "James Rodríguez",
        edad: 34,
        club: "Club León",
        dribling: 84,
        velocidad: 75,
        regate: 85,
        tiro: 86,
        pase: 89,
        fisico: 68,
        url_imagen: "https://th.bing.com/th/id/R.15feed11386d7b35d1ecfd2ec566e9d2?rik=tRMsKroplo%2fX4Q&pid=ImgRaw&r=0",
        seleccion_id: colombia.id
      },
      {
        nombre: "Lionel Messi",
        edad: 37,
        club: "Inter Miami",
        dribling: 95,
        velocidad: 85,
        regate: 96,
        tiro: 99,
        pase: 99,
        fisico: 73,
        url_imagen: "https://imagenes.20minutos.es/uploads/imagenes/2025/01/30/messi-celebra-un-gol-con-la-camiseta-de-argentina-en-las-clasificatorias-para-el-mundial-de-2026.jpeg",
        seleccion_id: argentina.id
      },
      {
        nombre: "Julián Álvarez",
        edad: 25,
        club: "Atlético de Madrid",
        dribling: 88,
        velocidad: 89,
        regate: 87,
        tiro: 90,
        pase: 85,
        fisico: 80,
        url_imagen: "https://www.clarin.com/img/2024/03/13/_zNZa69Tq_720x0__1.jpg",
        seleccion_id: argentina.id
      },
      {
        nombre: "Lamine Yamal",
        edad: 18,
        club: "Barcelona",
        dribling: 94,
        velocidad: 88,
        regate: 92,
        tiro: 85,
        pase: 82,
        fisico: 70,
        url_imagen: "https://tse3.mm.bing.net/th/id/OIP.KrzqEGj_giqfBx5Ey6d-OAHaLG?w=683&h=1024&rs=1&pid=ImgDetMain&o=7&rm=3",
        seleccion_id: espana.id
      },
      {
        nombre: "Pedri González",
        edad: 22,
        club: "Barcelona",
        dribling: 89,
        velocidad: 82,
        regate: 88,
        tiro: 83,
        pase: 90,
        fisico: 75,
        url_imagen: "https://phantom-marca.unidadeditorial.es/0c7c137016bef3bcee6aa2fb60a57073/resize/1320/f/jpg/assets/multimedia/imagenes/2022/11/22/16691342008544.jpg",
        seleccion_id: espana.id
      }
    ]);

    console.log("✅ Datos insertados con éxito");
    process.exit();
  } catch (error) {
    console.error("❌ Error insertando datos:", error);
    process.exit(1);
  }
}

seed();
