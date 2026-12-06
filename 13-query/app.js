function getQuery(obj){
   const result = [];
   for (const key in obj) {
      result.push(`${key}=${obj[key]}`)
   }
   return result.join("&")
}

console.log(getQuery({search: "Вася", take: 10}));