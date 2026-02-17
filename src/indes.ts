//Ejercicio 1. Codifique un Ejercicio donde el objeto necesite 5 atributos como: nombre,
//apellido, teléfono, correo, codIdentificacion. Solamente el ultimo atributo debe de
//tener su modificador como privado. Imprima en pantalla los atributos del objeto sin
//utilizar métodos.

class Persona {
    Nombre: string 
    Apellido: string
    telefono: string
    correo: string
    private codigoIdentificacion: string
    
    constructor(Nombre: string, Apellido: string, telefono: string, correo: string, codIdentificacion: string) {
        this.Nombre = Nombre;
        this.Apellido = Apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codigoIdentificacion = codIdentificacion;
    }
} 

const persona1 = new Persona("Juan", "Perez", "1234567890", "juan.perez@example.com", "U20260123");
console.log(persona1.Nombre);
console.log(persona1.Apellido);
console.log(persona1.telefono);
console.log(persona1.correo);
// No se puede acceder a codIdentificacion ya que es privado


//Ejercicio 2. Codifique un Ejercicio donde se evalué el precio a pagar por un producto, los
//atributos pueden ser a su criterio, tomar en cuenta que se debe de manejar un
//parámetro descuento que seria un porcentaje, el parámetro se debe de enviar en la
//función no debe de inicializarse con el objeto. El método que cree debe de mostrar el
// siguiente mensaje:
//****Cantidad de producto: cantidad*****
//****Precio: $Precio******
//****Descuento: $descuento****
//****Iva: $iva****
//****Total a pagar*****

class Producto {
    nombre: string
    precio: number
    cantidad: number
    
    private descuento: number
    
    constructor(nombre: string, precio: number, cantidad: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
        this.descuento = 0; // Inicializamos el descuento en 0
    }
    
    calcularTotal(descuento: number): void {
        this.descuento = descuento;
        const iva = this.precio * 0.16; // Suponiendo un IVA del 16%
        const totalSinDescuento = this.precio * this.cantidad;
        const totalDescuento = totalSinDescuento * (this.descuento / 100);
        const totalPagar = totalSinDescuento - totalDescuento + iva;
        console.log(`Cantidad de producto: ${this.cantidad}`);
        console.log(`Precio: $${this.precio}`);
        console.log(`Descuento: $${totalDescuento}`);
        console.log(`Iva: $${iva}`);
        console.log(`Total a pagar: $${totalPagar}`);
    } 
}

const producto1 = new Producto("Laptop", 1000, 2);
producto1.calcularTotal(10); // Aplicando un descuento del 10%



//Ejercicio 3. Codifique un Ejercicio en el cual se pueda verificar la edad de una persona
//utilizando solamente la fecha de nacimiento, y calcular su estado por medio de la
//edad, si es 0 a 2 años = bebe , mayor de 2 a 10 es niño/niña, mayor de 10 a 14 = pre
//adolescente, mayor de 14 a 17 = adolescente, mayor e igual a 18 a 30= joven, mayor de
//30 a 50 = adulto, de 50 en adelante = adulto mayor.

class personaEdades{
    nombre: string;
    fechaNacimiento: Date;

    constructor(nombre: string, fechaNacimiento: Date) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }
}       

function verificarEdad(persona: personaEdades): void {
    const fechaActual = new Date();
    const edad = fechaActual.getDate() - persona.fechaNacimiento.getDate();
    let estado: string;

    if (edad >=0 && edad <= 2) {
        estado = "Bebé";
        } else if (edad > 2 && edad <= 10 ) {
            estado = "Niño/niña";
        } else if (edad > 10 && edad <= 14 ) {
            estado = "Pre-adolescente";
        } else if (edad > 14 && edad <= 17 ) {
            estado = "Adolescente";
        } else if (edad >= 18 && edad <= 10 ) {
            estado = "Joven";
        } else if (edad > 30 && edad <= 50 ) {
            estado = "Adulto";
        } else {
            estado = "Adulto mayor";
        } 
        console.log(`${persona.nombre} tiene ${edad} años y es ${estado}`);
}

const persona2 = new personaEdades("Maria", new Date(1990, 5, 15));
verificarEdad(persona2);
