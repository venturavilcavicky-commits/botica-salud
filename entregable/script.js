let productos = JSON.parse(localStorage.getItem("productos")) || [
    {
      nombre: "Paracetamol",
      categoria: "Analgésico",
      precio: 2.50,
      stock: 12,
      vencimiento: "2026-12-20"
    },
    {
      nombre: "Ibuprofeno",
      categoria: "Antiinflamatorio",
      precio: 3.00,
      stock: 5,
      vencimiento: "2026-10-15"
    },
    {
      nombre: "Alcohol medicinal",
      categoria: "Limpieza",
      precio: 6.50,
      stock: 3,
      vencimiento: "2027-01-10"
    }
  ];
  
  let ventas = JSON.parse(localStorage.getItem("ventas")) || [];
  
  function guardarDatos() {
    localStorage.setItem("productos", JSON.stringify(productos));
    localStorage.setItem("ventas", JSON.stringify(ventas));
  }
  
  function agregarProducto() {
    let nombre = document.getElementById("nombre").value;
    let categoria = document.getElementById("categoria").value;
    let precio = Number(document.getElementById("precio").value);
    let stock = Number(document.getElementById("stock").value);
    let vencimiento = document.getElementById("vencimiento").value;
  
    if (nombre === "" || categoria === "" || precio <= 0 || stock < 0 || vencimiento === "") {
      alert("Completa todos los datos correctamente");
      return;
    }
  
    productos.push({ nombre, categoria, precio, stock, vencimiento });
  
    guardarDatos();
    mostrarProductos();
  
    document.getElementById("nombre").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("vencimiento").value = "";
  
    alert("Producto registrado correctamente");
  }
  
  function mostrarProductos() {
    let tabla = document.getElementById("tablaProductos");
    if (!tabla) return;
  
    let buscar = document.getElementById("buscar")?.value.toLowerCase() || "";
    tabla.innerHTML = "";
  
    productos
      .filter(producto => producto.nombre.toLowerCase().includes(buscar))
      .forEach((producto, index) => {
        let estado = "";
  
        if (producto.stock === 0) {
          estado = "<span class='agotado'>Agotado</span>";
        } else if (producto.stock <= 5) {
          estado = "<span class='bajo'>Stock bajo</span>";
        } else {
          estado = "<span class='normal'>Disponible</span>";
        }
  
        tabla.innerHTML += `
          <tr>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>S/ ${producto.precio.toFixed(2)}</td>
            <td>${producto.stock}</td>
            <td>${producto.vencimiento}</td>
            <td>${estado}</td>
            <td>
              <button onclick="eliminarProducto(${index})">Eliminar</button>
            </td>
          </tr>
        `;
      });
  }
  
  function eliminarProducto(index) {
    let confirmar = confirm("¿Deseas eliminar este producto?");
    if (confirmar) {
      productos.splice(index, 1);
      guardarDatos();
      mostrarProductos();
    }
  }
  
  function cargarVentas() {
    let select = document.getElementById("productoVenta");
    let lista = document.getElementById("listaVentas");
  
    if (select) {
      select.innerHTML = "<option value=''>Seleccione un producto</option>";
  
      productos.forEach((producto, index) => {
        if (producto.stock > 0) {
          select.innerHTML += `
            <option value="${index}">
              ${producto.nombre} - S/ ${producto.precio.toFixed(2)} - Stock: ${producto.stock}
            </option>
          `;
        }
      });
    }
  
    if (lista) {
      lista.innerHTML = "";
  
      let total = 0;
  
      ventas.forEach(venta => {
        total += venta.precio;
  
        lista.innerHTML += `
          <li>
            <strong>Cliente:</strong> ${venta.cliente}<br>
            <strong>Producto:</strong> ${venta.producto}<br>
            <strong>Total:</strong> S/ ${venta.precio.toFixed(2)}<br>
            <strong>Fecha:</strong> ${venta.fecha}
          </li>
        `;
      });
  
      document.getElementById("totalVentas").textContent = total.toFixed(2);
    }
  }
  
  function venderProducto() {
    let cliente = document.getElementById("cliente").value;
    let index = document.getElementById("productoVenta").value;
  
    if (cliente === "" || index === "") {
      alert("Ingrese el cliente y seleccione un producto");
      return;
    }
  
    if (productos[index].stock <= 0) {
      alert("Producto agotado");
      return;
    }
  
    productos[index].stock--;
  
    ventas.push({
      cliente: cliente,
      producto: productos[index].nombre,
      precio: productos[index].precio,
      fecha: new Date().toLocaleString()
    });
  
    guardarDatos();
    if (productos[index].stock <= 5) {
        alert("⚠️ Alerta de stock bajo: debes reponer " + productos[index].nombre);
      }
    }
  
    document.getElementById("cliente").value = "";
  
    cargarVentas();
  
    alert("Venta registrada correctamente");
  