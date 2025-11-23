// 1. Mostrar todos los documentos en la colección Restaurantes.
use('restaurantes'); 

db.restaurantes.find();

// 2. Mostrar el restaurant_id y name por todos los documentos en la colección Restaurantes.
db.restaurantes.find(
  {},
  { restaurant_id: 1, name: 1, _id: 0 }
);

// 3. Mostrar el restaurante_id, name, borough y cuisine.
db.restaurantes.find(
    {},
    {restaurant_id: 1, name: 1, borough: 1, cuisine: 1, _id: 0} 
);

// 4. Mostrar restaurante_id, name, borough y zip code.
db.restaurantes.find(
    {},
    {restaurant_id: 1, name: 1, borough: 1, "address.zipcode": 1, _id: 0}
);

// 5. Mostrar todos los restaurantes que están en el Bronx.

db.restaurantes.find(
    {borough: "Bronx"}
);

// 6. Mostrar los primeros 5 restaurantes que están en el Bronx.
db.restaurantes.find(
    {borough: "Bronx"}
).limit(5);

// 7. Mostrar los próximos 5 restaurantes después de saltar los primeros 5 del Bronx.
db.restaurantes.find(
    {borough: "Bronx"}
).skip(5) .limit(5);

// 8. Encontrar los restaurantes con un resultado de más de 90.
db.restaurantes.find(
    {"grades.score": {$gt:90}}
);

// 9. Encontrar los restaurantes con un resultado de más de 80 pero menos que 100.
db.restaurantes.find(
    {"grades.score": {$gt:80, $lt: 100}}
);

// 10. Encontrar los restaurantes con menor longitud que -95.754168.
db.restaurantes.find(
  { "location.coordinates": { $lt: -95.754168 } }
);

// 11. Encontrar restaurantes que no preparen 'American', con calificación > 70 y longitud < -65.754168.
db.restaurantes.find(
    {
    $and: [
        {cuisine: {$ne: "American"}},
        {"grades.score": {$gt:70}},
        {"location.coordinates": {$lt: -65.754168}}
    ]
}
);

// 12. El mateix que l'anterior però sense usar operador $and.
db.restaurantes.find(
    {
        cuisine: {$ne: "American"},
        "grades.score": {$gt:70},
        "location.coordinates": {$lt: -65.754168}
    }
);
// 13. Trobar restaurants que no són 'American', grau 'A', i no són de Brooklyn. Ordenats per cuisine descendent.
db.restaurantes.find(
    {
        cuisine:{$ne: "American"},
        "grades.grade": "A",
        borough: {$ne: "Brookklyn"}
    }
).sort({cuisine: -1});


// 14. Trobar restaurant_id, name, borough i cuisine on el nom comença amb 'Wil'.
db.restaurantes.find(
    {name: /^Wil/},
    {restaurant_id:1, name:1, borough:1, cuisine:1}
);

// 15. Trobar restaurant_id, name, borough i cuisine on el nom acaba en 'ces'.
db.restaurantes.find(
{
    $or: [
        {restaurant_id:  /ces$/},
        {name:  /ces$/},
        {cuisine:  /ces$/},
        {borough:  /ces$/},
        {cuisine:  /ces$/},
    ]
}
);

// 16. Trobar restaurant_id, name, borough i cuisine on el nom conté 'Reg'.
db.restaurantes.find(
    {name: /Reg/},
    {restaurant_id:1, name:1, borough:1, cuisine:1}
);

// 17. Trobar restaurants del Bronx que preparen cuina americana o xinesa.
db.restaurantes.find(
    {
        borough: "Bronx",
        $or: [
            {cuisine: "American"},  
            {cuisine: "Chinese"}
        ]
    }
);

// 18. Trobar restaurant_id, name, borough i cuisine per a Staten Island, Queens, Bronx o Brooklyn.
db.restaurantes.find(
    {
        borough: {$in: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}
    },
    {restaurant_id:1, name:1, borough:1, cuisine:1}
);

// 19. Trobar restaurant_id, name, borough i cuisine per a restaurants que NO són d'aquests barris.
db.restaurantes.find(
    {
        borough: {$nin: ["Staten Island", "Queens", "Bronx", "Brooklyn"]}
    },
    {restaurant_id:1, name:1, borough:1, cuisine:1}
);

// 20. Trobar restaurant_id, name, borough i cuisine amb marcador no superior a 10.
db.restaurantes.find(
    {
        "grades.score": {$lte: 10}
    },
    {restaurant_id:1, name:1, borough:1, cuisine:1, _id:0}
);

// 21. Encontrar restaurantes que preparan pescado, no 'American' ni 'Chinees', o nombre comienza con 'Wil'.
db.restaurantes.find(
    {
        cuisine: {$eq: "Seafood"},
        $and:  [
        {cuisine: {$ne: "American"}},
        {cuisine: {$ne: "Chinese"}},
        {name: {$regex: /^Wil/}}
        ]
    },
);

// 22. Encontrar restaurante_id, name, y gradas por grado "A", resultado 11, y fecha "2014-08-11T00:00:00Z".
db.restaurantes.find(
    {
        "grades.grade": "A",
        "grades.score": 11,
        "grades.date": ISODate("2014-08-11T00:00:00Z")
    },
    {restaurant_id:1, name:1, grades:1, _id:0}
);

// 23. Encontrar restaurante_id, name y gradas donde el 2º elemento tiene grado "A", score 9 y fecha "2014-08-11T00:00:00Z".
db.restaurantes.find(
    {
        "grades.1.grade": "A",
        "grades.1.score": 9,
        "grades.1.date": ISODate("2014-08-11T00:00:00Z")
    },
    {restaurant_id:1, name:1, grades:1, _id:0}
);

// 24. Encontrar el restaurante_id, name, street, zipcode y coordenadas de los restaurantes a menos de 5 km de [-74, 40.7].
db.restaurantes.find(
    {
        "location.coordinates": {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [-74, 40.7]
                },
                $maxDistance: 5000
            }
        }

    },
    {restaurant_id:1, name:1, "address.street":1, "address.zipcode":1, "location.coordinates":1, _id:0}
);

// 25. Ordenar los nombres de los restaurantes en orden ascendente, mostrando todas las columnas.
db.restaurantes.find().sort({name: 1});

// 26. Ordenar los nombres de los restaurantes en orden descendente, mostrando todas las columnas.
db.restaurantes.find().sort({name: -1});

// 27. Ordenar cuisine ascendente y borough descendente.
db.restaurantes.find().sort({cuisine: 1, borough: -1});


// 28. Mostrar direcciones que no contienen la calle.
db.restaurantes.find(
    {
        "address.street": { $exists: false }
    }
);

// 29. Seleccionar documentos donde el valor de coordinate es de tipo Double. Mostrar el name, restaurante_id y coordinadas.
db.restaurantes.find(
  {
    "location.coordinates.0": { $type: "double" },
  },
  { name: 1,restaurant_id: 1,"location.coordinates": 1}
);

// 30. Mostrar restaurant_id, name y grade por restaurantes con marcador divisible por 7 (resto 0).
db.restaurantes.find(
    {
        "grades.score": { $mod: [7, 0] }
    },
    {restaurant_id:1, name:1, "grades.grade":1}
);

// 31. Encontrar name, borough, longitud, latitud y cuisine por nombres que contienen 'mon'.

db.restaurantes.find(
    {
        name: { $regex: /mon/ }
    },
    {name:1, borough:1, "location.coordinates":1, cuisine:1}
);


// 32. Mostrar restaurant_id, name y grade y resultado de más de 80 pero menos que 100.
db.restaurantes.find(
    {
        "grades.score": { $gt: 80, $lt: 100 }
    },
    {restaurant_id:1, name:1, "grades.grade":1, "grades.score":1}
);
