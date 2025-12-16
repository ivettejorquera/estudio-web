import pymupdf

# --- Funciones auxiliares ---

def anadir_campo_texto(pagina, rect, nombre_campo, etiqueta_campo, valor_defecto=""):
    """
    Añade un campo de texto (Widget) a una página PDF.

    Args:
        pagina: El objeto de página de PyMuPDF.
        rect: Las coordenadas (pymupdf.Rect) donde se ubicará el campo.
        nombre_campo: El nombre interno del campo.
        etiqueta_campo: La etiqueta visible o ayuda emergente para el campo.
        valor_defecto: El valor inicial del campo.
    """
    widget = pymupdf.Widget()
    widget.rect = rect
    widget.field_name = nombre_campo
    widget.field_label = etiqueta_campo
    widget.field_type = pymupdf.PDF_WIDGET_TYPE_TEXT
    widget.field_value = valor_defecto
    widget.text_font = "helv"
    widget.text_fontsize = 9
    # Estilo del borde para que sea visible pero no intrusivo
    widget.border_color = (0.7, 0.7, 0.7)
    widget.fill_color = (0.95, 0.95, 0.95)

    pagina.add_widget(widget)


# --- Creación del PDF ---

# Abrir la imagen como un documento PDF de una sola página
img_doc = pymupdf.open("image.png")
# Obtener las dimensiones de la imagen para crear una página del mismo tamaño
img_rect = img_doc[0].rect
ancho, alto = img_rect.width, img_rect.height

# Crear un nuevo documento PDF
doc = pymupdf.open()
page = doc.new_page(width=ancho, height=alto)

# Insertar la imagen como fondo de la página
page.insert_image(img_rect, filename="image.png")


# --- Coordenadas y adición de campos de texto ---

# Las coordenadas se han estimado y pueden necesitar ajustes.
# El formato es (x0, y0, x1, y1).

# Fila: EFX ID, N Solicitud
anadir_campo_texto(page, pymupdf.Rect(70, 50, 200, 65), "efx_id", "EFX ID")
anadir_campo_texto(page, pymupdf.Rect(450, 50, 550, 65), "n_solicitud", "N Solicitud")

# Fila: Fecha de Solicitud
anadir_campo_texto(page, pymupdf.Rect(45, 110, 250, 130), "fecha_solicitud", "Fecha de Solicitud")

# Sección: Identificación del Cliente
anadir_campo_texto(page, pymupdf.Rect(150, 188, 550, 203), "razon_social", "Nombre/Razón Social")
anadir_campo_texto(page, pymupdf.Rect(100, 218, 250, 233), "cuil_cuit", "CUIL/CUIT")
anadir_campo_texto(page, pymupdf.Rect(320, 218, 550, 233), "direccion", "Dirección")
anadir_campo_texto(page, pymupdf.Rect(100, 248, 250, 263), "provincia", "Provincia")
anadir_campo_texto(page, pymupdf.Rect(320, 248, 450, 263), "ciudad", "Ciudad")
anadir_campo_texto(page, pymupdf.Rect(500, 248, 550, 263), "pais", "País")
anadir_campo_texto(page, pymupdf.Rect(100, 278, 550, 293), "actividad", "Actividad")

# Sección: Contacto Comercial
anadir_campo_texto(page, pymupdf.Rect(100, 318, 400, 333), "cc_nombre", "Nombre (Contacto Comercial)")
anadir_campo_texto(page, pymupdf.Rect(450, 318, 550, 333), "cc_dni", "DNI (Contacto Comercial)")
anadir_campo_texto(page, pymupdf.Rect(100, 348, 400, 363), "cc_email", "Email (Contacto Comercial)")
anadir_campo_texto(page, pymupdf.Rect(450, 348, 550, 363), "cc_cargo", "Cargo (Contacto Comercial)")
anadir_campo_texto(page, pymupdf.Rect(100, 378, 400, 393), "cc_telefono", "Teléfono (Contacto Comercial)")

# Sección: Usuario administrador portal autogestión
anadir_campo_texto(page, pymupdf.Rect(100, 428, 400, 443), "ua_nombre", "Nombre (Admin Portal)")
anadir_campo_texto(page, pymupdf.Rect(450, 428, 550, 443), "ua_dni", "DNI (Admin Portal)")
anadir_campo_texto(page, pymupdf.Rect(100, 458, 400, 473), "ua_email", "Email (Admin Portal)")
anadir_campo_texto(page, pymupdf.Rect(450, 458, 550, 473), "ua_cargo", "Cargo (Admin Portal)")
anadir_campo_texto(page, pymupdf.Rect(100, 488, 400, 503), "ua_telefono", "Teléfono (Admin Portal)")

# Sección: Contacto envío de facturas
anadir_campo_texto(page, pymupdf.Rect(120, 538, 400, 553), "cf_nombre1", "Nombre 1 (Facturas)")
anadir_campo_texto(page, pymupdf.Rect(450, 538, 550, 553), "cf_email1", "Email 1 (Facturas)")
anadir_campo_texto(page, pymupdf.Rect(120, 568, 400, 583), "cf_nombre2", "Nombre 2 (Facturas)")
anadir_campo_texto(page, pymupdf.Rect(450, 568, 550, 583), "cf_email2", "Email 2 (Facturas)")

# Sección: Contacto para atender consultas del titular de datos
anadir_campo_texto(page, pymupdf.Rect(100, 618, 400, 633), "cd_nombre", "Nombre (Consultas Datos)")
anadir_campo_texto(page, pymupdf.Rect(450, 618, 550, 633), "cd_dni", "DNI (Consultas Datos)")
anadir_campo_texto(page, pymupdf.Rect(100, 648, 400, 663), "cd_email", "Email (Consultas Datos)")
anadir_campo_texto(page, pymupdf.Rect(450, 648, 550, 663), "cd_cargo", "Cargo (Consultas Datos)")
anadir_campo_texto(page, pymupdf.Rect(100, 678, 400, 693), "cd_telefono", "Teléfono (Consultas Datos)")

# Sección: Representante Legal 1
anadir_campo_texto(page, pymupdf.Rect(100, 728, 400, 743), "rl_nombre", "Nombre (Rep. Legal)")
anadir_campo_texto(page, pymupdf.Rect(450, 728, 550, 743), "rl_dni", "DNI (Rep. Legal)")
anadir_campo_texto(page, pymupdf.Rect(100, 758, 400, 773), "rl_email", "Email (Rep. Legal)")
anadir_campo_texto(page, pymupdf.Rect(450, 758, 550, 773), "rl_telefono", "Teléfono (Rep. Legal)")

# Sección: Nombre de ejecutivo Comercial o Franquicia Equifax
anadir_campo_texto(page, pymupdf.Rect(320, 808, 550, 823), "ejecutivo_nombre", "Nombre Ejecutivo")
anadir_campo_texto(page, pymupdf.Rect(100, 838, 400, 853), "ejecutivo_email", "Email Ejecutivo")
anadir_campo_texto(page, pymupdf.Rect(450, 838, 550, 853), "ejecutivo_telefono", "Teléfono Ejecutivo")

# Sección: Propósito de la utilización del servicio
anadir_campo_texto(page, pymupdf.Rect(250, 888, 550, 903), "proposito", "Propósito del servicio")


# --- Guardar el PDF ---
output_filename = "formulario_interactivo.pdf"
doc.save(output_filename, garbage=4, deflate=True, clean=True)
doc.close()

print(f"PDF interactivo guardado como '{output_filename}'")
