# Estructura de la Base de Datos - Stocky

## Tablas

| table_schema | table_name | column_name | data_type | is_nullable |
| :--- | :--- | :--- | :--- | :--- |
| public | asignarempresa | id_usuario | bigint | YES |
| public | asignarempresa | id_empresa | bigint | YES |
| public | asignarempresa | id | bigint | NO |
| public | categorias | id | bigint | NO |
| public | categorias | id_empresa | bigint | YES |
| public | categorias | descripcion | text | NO |
| public | categorias | color | text | YES |
| public | empresa | nombre | text | NO |
| public | empresa | simbolomoneda | text | YES |
| public | empresa | id | bigint | NO |
| public | empresa | iduseradmin | bigint | YES |
| public | kardex | tipo | text | YES |
| public | kardex | estado | bigint | YES |
| public | kardex | id_usuario | bigint | YES |
| public | kardex | fecha | date | NO |
| public | kardex | detalle | text | YES |
| public | kardex | id | bigint | NO |
| public | kardex | id_producto | bigint | YES |
| public | kardex | cantidad | double precision | YES |
| public | kardex | id_empresa | bigint | YES |
| public | marca | id | bigint | NO |
| public | marca | descripcion | text | NO |
| public | marca | id_empresa | bigint | YES |
| public | modulos | nombre | text | NO |
| public | modulos | check | boolean | YES |
| public | modulos | id | bigint | NO |
| public | permisos | id_usuario | bigint | NO |
| public | permisos | idmodulo | bigint | YES |
| public | permisos | id | bigint | NO |
| public | productos | id_categoria | bigint | YES |
| public | productos | codigointerno | text | YES |
| public | productos | stock_minimo | bigint | YES |
| public | productos | id | bigint | NO |
| public | productos | preciocompra | numeric | YES |
| public | productos | stock | numeric | YES |
| public | productos | idmarca | bigint | YES |
| public | productos | precioventa | numeric | YES |
| public | productos | id_empresa | bigint | YES |
| public | productos | codigobarras | text | YES |
| public | productos | descripcion | text | NO |
| public | usuarios | telefono | text | YES |
| public | usuarios | tipodoc | text | YES |
| public | usuarios | correo | text | YES |
| public | usuarios | nombres | text | NO |
| public | usuarios | tipouser | text | NO |
| public | usuarios | estado | text | YES |
| public | usuarios | direccion | text | YES |
| public | usuarios | idauth | text | NO |
| public | usuarios | nro_doc | text | YES |
| public | usuarios | id | bigint | NO |
| public | usuarios | fecharegistro | date | NO |
| storage | buckets | id | text | NO |
| storage | buckets | owner_id | text | YES |
| storage | buckets | owner | uuid | YES |
| storage | buckets | created_at | timestamp with time zone | YES |
| storage | buckets | updated_at | timestamp with time zone | YES |
| storage | buckets | public | boolean | YES |
| storage | buckets | avif_autodetection | boolean | YES |
| storage | buckets | file_size_limit | bigint | YES |
| storage | buckets | type | USER-DEFINED | NO |
| storage | buckets | allowed_mime_types | ARRAY | YES |
| storage | buckets | name | text | NO |
| storage | buckets_analytics | id | uuid | NO |
| storage | buckets_analytics | updated_at | timestamp with time zone | NO |
| storage | buckets_analytics | type | USER-DEFINED | NO |
| storage | buckets_analytics | created_at | timestamp with time zone | NO |
| storage | buckets_analytics | format | text | NO |
| storage | buckets_analytics | name | text | NO |
| storage | buckets_analytics | deleted_at | timestamp with time zone | YES |
| storage | buckets_vectors | id | text | NO |
| storage | buckets_vectors | updated_at | timestamp with time zone | NO |
| storage | buckets_vectors | created_at | timestamp with time zone | NO |
| storage | buckets_vectors | type | USER-DEFINED | NO |
| storage | migrations | name | character varying | NO |
| storage | migrations | executed_at | timestamp without time zone | YES |
| storage | migrations | id | integer | NO |
| storage | migrations | hash | character varying | NO |
| storage | objects | created_at | timestamp with time zone | YES |
| storage | objects | id | uuid | NO |
| storage | objects | owner | uuid | YES |
| storage | objects | updated_at | timestamp with time zone | YES |
| storage | objects | last_accessed_at | timestamp with time zone | YES |
| storage | objects | metadata | jsonb | YES |
| storage | objects | user_metadata | jsonb | YES |
| storage | objects | path_tokens | ARRAY | YES |
| storage | objects | version | text | YES |
| storage | objects | owner_id | text | YES |
| storage | objects | bucket_id | text | YES |
| storage | objects | name | text | YES |
| storage | s3_multipart_uploads | upload_signature | text | NO |
| storage | s3_multipart_uploads | bucket_id | text | NO |
| storage | s3_multipart_uploads | id | text | NO |
| storage | s3_multipart_uploads | version | text | NO |
| storage | s3_multipart_uploads | metadata | jsonb | YES |
| storage | s3_multipart_uploads | user_metadata | jsonb | YES |
| storage | s3_multipart_uploads | owner_id | text | YES |
| storage | s3_multipart_uploads | in_progress_size | bigint | NO |
| storage | s3_multipart_uploads | key | text | NO |
| storage | s3_multipart_uploads | created_at | timestamp with time zone | NO |
| storage | s3_multipart_uploads_parts | key | text | NO |

## RLS (Row Level Security) Policies

| schemaname | tablename | policyname | permissive | roles | cmd | definicion_condicion |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| public | usuarios | Enable read access for all users | PERMISSIVE | {public} | SELECT | true |
| public | usuarios | Enable insert for authenticated users only | PERMISSIVE | {authenticated} | INSERT | null |
| public | usuarios | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | usuarios | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | categorias | Enable read access for all users | PERMISSIVE | {authenticated} | SELECT | true |
| public | categorias | Enable insert for authenticated users only | PERMISSIVE | {authenticated} | INSERT | null |
| public | categorias | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | categorias | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | empresa | Enable read access for all users | PERMISSIVE | {authenticated} | SELECT | true |
| public | empresa | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | empresa | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | marca | Enable read access for all users | PERMISSIVE | {authenticated} | SELECT | true |
| public | marca | Enable insert for authenticated users only | PERMISSIVE | {authenticated} | INSERT | null |
| public | marca | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | marca | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | modulos | Enable read access for all users | PERMISSIVE | {authenticated} | SELECT | true |
| public | modulos | Enable insert for authenticated users only | PERMISSIVE | {authenticated} | INSERT | null |
| public | modulos | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | modulos | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | permisos | Policy with table joins | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | permisos | Enable delete for users based on user_id | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | asignarempresa | Enable read access for all users | PERMISSIVE | {authenticated} | SELECT | true |
| public | productos | select | PERMISSIVE | {public} | SELECT | true |
| public | productos | update | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | productos | delete | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | productos | insert | PERMISSIVE | {authenticated} | INSERT | null |
| public | asignarempresa | update | PERMISSIVE | {authenticated} | UPDATE | (id = id) |
| public | asignarempresa | delete | PERMISSIVE | {authenticated} | DELETE | (id = id) |
| public | permisos | Enable insert for authenticated users only | PERMISSIVE | {public} | INSERT | null |
| public | asignarempresa | Enable insert for authenticated users only | PERMISSIVE | {public} | INSERT | null |
| public | permisos | Enable read access for all users | PERMISSIVE | {public} | SELECT | true |
| public | empresa | Enable insert for authenticated users only | PERMISSIVE | {authenticated} | INSERT | null |
| public | kardex | select | PERMISSIVE | {authenticated} | SELECT | true |
| public | kardex | insert | PERMISSIVE | {authenticated} | INSERT | null |
| public | kardex | delete | PERMISSIVE | {authenticated} | DELETE | (id = id) |

## Triggers

| tabla | trigger_name | evento | definicion |
| :--- | :--- | :--- | :--- |
| empresa | pordefectotrigger | INSERT | EXECUTE FUNCTION inserpordefecto() |
| usuarios | permisostrigger | INSERT | EXECUTE FUNCTION insertpermisos() |
| kardex | eliminarkardextrigger | DELETE | EXECUTE FUNCTION eliminarkardexdisparado() |
| kardex | modificarstocktrigger | INSERT | EXECUTE FUNCTION modificarstock() |

## Funciones y Procedimientos

### `reportproductosbajominimo`
```sql
CREATE OR REPLACE FUNCTION public.reportproductosbajominimo(_id_empresa integer)
 RETURNS TABLE(id integer, descripcion text, stock numeric, stock_minimo numeric, codigobarras text, codigointerno text, precioventa numeric, preciocompra numeric, id_empresa integer)
 LANGUAGE sql
AS $function$
select
  p.id, p.descripcion, p.stock, p.stock_minimo, p.codigobarras, p.codigointerno,
  p.precioventa, p.preciocompra, p.id_empresa

from
  productos p
where
  p.id_empresa = _id_empresa and p.stock <= p.stock_minimo
$function$
```

### `insertarmarca`
```sql
CREATE OR REPLACE FUNCTION public.insertarmarca(_descripcion text, _idempresa integer)
 RETURNS void
 LANGUAGE plpgsql
AS $function$
BEGIN
  PERFORM 1 FROM marca WHERE descripcion = _descripcion AND 
  id_empresa = _idempresa;
  IF FOUND THEN
    RAISE EXCEPTION 'Datos duplicados';
  ELSE
    INSERT INTO marca (descripcion, id_empresa)
    VALUES (_descripcion, _idempresa);
  END IF;
END;
$function$
```

### `mostrarkardexempresa` (por empresa y producto)
```sql
CREATE OR REPLACE FUNCTION public.mostrarkardexempresa(_id_empresa integer, _id_producto integer)
 RETURNS TABLE(id integer, descripcion text, fecha text, cantidad double precision, tipo text, detalle text, nombre text, stock numeric, estado integer)
 LANGUAGE sql
AS $function$
select kardex.id, productos.descripcion, kardex.fecha, kardex.cantidad, kardex.tipo, kardex.detalle, usuarios.nombres, productos.stock, kardex.estado from 
kardex inner join empresa on empresa.id=kardex.id_empresa
inner join usuarios on usuarios.id=kardex.id_usuario
inner join productos on productos.id=kardex.id_producto
where kardex.id_empresa=_id_empresa and kardex.id_producto=_id_producto
$function$
```

### `insertarcategorias`
```sql
CREATE OR REPLACE FUNCTION public.insertarcategorias(_descripcion text, _idempresa integer, _color text)
 RETURNS void
 LANGUAGE plpgsql
AS $function$
BEGIN
  PERFORM 1 FROM categorias WHERE descripcion = _descripcion AND 
  id_empresa = _idempresa;
  IF FOUND THEN
    RAISE EXCEPTION 'Datos duplicados';
  ELSE
    INSERT INTO categorias (descripcion, id_empresa, color)
    VALUES (_descripcion, _idempresa, _color);
  END IF;
END;
$function$
```

### `inserpordefecto`
```sql
CREATE OR REPLACE FUNCTION public.inserpordefecto()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$ 
declare item record;
begin
 insert into marca(descripcion, id_empresa)
 values('NuevaMarca', new.id);
 insert into categorias(descripcion, color, id_empresa)
 values('NuevaCategoria', '#FFFFFF', new.id);
 insert into asignarempresa(id_empresa, id_usuario)
 values(new.id, new.iduseradmin);
 return new;
end
$function$
```

### `mostrarproductos`
```sql
CREATE OR REPLACE FUNCTION public.mostrarproductos(_id_empresa integer)
 RETURNS TABLE(id integer, descripcion text, idmarca integer, stock numeric, stock_minimo integer, codigobarras text, codigointerno text, precioventa numeric, preciocompra numeric, id_categoria integer, id_empresa integer, marca text, categoria text, color text)
 LANGUAGE sql
AS $function$
select 
  p.id,
  p.descripcion,
  p.idmarca,
  p.stock,
  p.stock_minimo,
  p.codigobarras,
  p.codigointerno,
  p.precioventa,
  p.preciocompra,
  p.id_categoria,
  p.id_empresa,
  m.descripcion as marca,
  c.descripcion as categoria,
  c.color
from productos p
inner join categorias c on c.id = p.id_categoria
inner join marca m on m.id = p.idmarca
where p.id_empresa = _id_empresa;
$function$
```

### `buscarproductos`
```sql
CREATE OR REPLACE FUNCTION public.buscarproductos(_id_empresa integer, buscador text)
 RETURNS TABLE(id integer, descripcion text, idmarca integer, stock numeric, stock_minimo integer, codigobarras text, codigointerno text, precioventa numeric, preciocompra numeric, id_categoria integer, id_empresa integer, marca text, categoria text, color text)
 LANGUAGE sql
AS $function$
select 
  p.id, p.descripcion, p.idmarca, p.stock, p.stock_minimo,
  p.codigobarras, p.codigointerno, p.precioventa, p.preciocompra,
  p.id_categoria, p.id_empresa,
  m.descripcion as marca,
  c.descripcion as categoria,
  c.color
from productos p
inner join categorias c on c.id = p.id_categoria
inner join marca m on m.id = p.idmarca
where 
  p.descripcion ilike '%'||buscador||'%' and p.id_empresa = _id_empresa;
$function$
```

### `buscarpersonal`
```sql
CREATE OR REPLACE FUNCTION public.buscarpersonal(_id_empresa integer, buscador text)
 RETURNS TABLE(id integer, nombres text, tipouser text, estado text, correo text, nro_doc text, telefono text, direccion text, tipodoc text)
 LANGUAGE sql
AS $function$
select u.id, u.nombres, u.tipouser, u.estado, u.correo, u.nro_doc, u.telefono, u.direccion, u.tipodoc
from asignarempresa inner join usuarios u on u.id=asignarempresa.id_usuario 
where u.nombres ilike '%'||buscador||'%' and asignarempresa.id_empresa=_id_empresa
$function$
```

### `contar_usuarios_por_empresa`
```sql
CREATE OR REPLACE FUNCTION public.contar_usuarios_por_empresa(_id_empresa integer)
 RETURNS integer
 LANGUAGE plpgsql
AS $function$
DECLARE
  cantidad_usuarios INT;
BEGIN
  SELECT COUNT(*) INTO cantidad_usuarios
  FROM asignarempresa
  WHERE id_empresa = _id_empresa;
  RETURN cantidad_usuarios;
END;
$function$
```

### `mostrarkardexempresa` (por empresa)
```sql
CREATE OR REPLACE FUNCTION public.mostrarkardexempresa(_id_empresa integer)
 RETURNS TABLE(id integer, descripcion text, fecha text, cantidad double precision, tipo text, detalle text, nombre text, stock numeric, estado integer)
 LANGUAGE sql
AS $function$
select kardex.id, productos.descripcion, kardex.fecha, kardex.cantidad, kardex.tipo, kardex.detalle, usuarios.nombres, productos.stock, kardex.estado from 
kardex inner join empresa on empresa.id=kardex.id_empresa
inner join usuarios on usuarios.id=kardex.id_usuario
inner join productos on productos.id=kardex.id_producto
where kardex.id_empresa=_id_empresa
$function$
```

### `buscarkardexempresa`
```sql
CREATE OR REPLACE FUNCTION public.buscarkardexempresa(_id_empresa integer, buscador text)
 RETURNS TABLE(id integer, descripcion text, fecha text, cantidad double precision, tipo text, detalle text, nombre text, stock numeric, estado integer)
 LANGUAGE sql
AS $function$
select kardex.id, productos.descripcion, kardex.fecha, kardex.cantidad, kardex.tipo, kardex.detalle, usuarios.nombres, productos.stock, kardex.estado from 
kardex inner join empresa on empresa.id=kardex.id_empresa
inner join usuarios on usuarios.id=kardex.id_usuario
inner join productos on productos.id=kardex.id_producto
where productos.descripcion ilike '%'||buscador||'%' and kardex.id_empresa=_id_empresa
$function$
```

### `eliminarkardexdisparado`
```sql
CREATE OR REPLACE FUNCTION public.eliminarkardexdisparado()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
  insert into kardex(fecha, tipo, id_usuario, id_producto, cantidad, id_empresa, detalle, estado)
  values (now(), old.tipo || '-anulado', old.id_usuario, old.id_producto, old.cantidad, old.id_empresa, old.detalle || '-anulado', 0);
  if old.tipo = 'entrada' then
    update productos
    set stock = stock - old.cantidad
    where id = old.id_producto;
  else
    update productos
    set stock = stock + old.cantidad
    where id = old.id_producto;
  end if;
  return old;
end;
$function$
```

### `anularkardexdisparado`
```sql
CREATE OR REPLACE FUNCTION public.anularkardexdisparado()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare
  stock_actual numeric;
begin

  -- ============================
  -- CASO UPDATE (estado 1 → 0)
  -- ============================
  if TG_OP = 'UPDATE' then

    if old.estado = 1 and new.estado = 0 then

      select stock
      into stock_actual
      from productos
      where id = old.id_producto
      for update;

      if old.tipo = 'entrada' then

        if stock_actual < old.cantidad then
          raise exception
          'No se puede anular la entrada. El stock ya fue consumido.';
        end if;

        update productos
        set stock = stock - old.cantidad
        where id = old.id_producto;

      elsif old.tipo = 'salida' then

        update productos
        set stock = stock + old.cantidad
        where id = old.id_producto;

      end if;

    end if;

    return new;

  end if;


  -- ============================
  -- CASO DELETE
  -- ============================
  if TG_OP = 'DELETE' then

    -- Convertimos el delete en anulación lógica
    update kardex
    set estado = 0
    where id = old.id;

    return null; -- cancelamos el delete físico

  end if;

  return null;

end;
$function$
```

### `mostrarpersonal`
```sql
CREATE OR REPLACE FUNCTION public.mostrarpersonal(_id_empresa integer)
 RETURNS TABLE(id integer, nombres text, tipouser text, estado text, correo text, nro_doc text, telefono text, direccion text, tipodoc text)
 LANGUAGE sql
AS $function$
select u.id, u.nombres, u.tipouser, u.estado, u.correo, u.nro_doc, u.telefono, u.direccion, u.tipodoc
from asignarempresa inner join usuarios u on u.id=asignarempresa.id_usuario 
where asignarempresa.id_empresa=_id_empresa
$function$
```

### `modificarstock`
```sql
CREATE OR REPLACE FUNCTION public.modificarstock()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare stockproducto numeric;
begin

  if new.tipo = 'entrada' then

    update productos
    set stock = stock + new.cantidad
    where id = new.id_producto;

  elsif new.tipo = 'salida' then

    select into stockproducto stock
    from productos
    where id = new.id_producto;

    if stockproducto >= new.cantidad then
      update productos
      set stock = stock - new.cantidad
      where id = new.id_producto;
    else
      raise exception 'Stock agotado para este producto';
    end if;

  end if;

  return new; 
end; 
$function$
```

### `insertarproductos`
```sql
CREATE OR REPLACE FUNCTION public.insertarproductos(_descripcion text, _idmarca integer, _stock numeric, _stock_minimo numeric, _codigobarras text, _codigointerno text, _precioventa numeric, _preciocompra numeric, _id_categoria integer, _id_empresa integer)
 RETURNS void
 LANGUAGE plpgsql
AS $function$
BEGIN
  PERFORM 1 FROM productos WHERE descripcion = _descripcion AND 
  id_empresa = _id_empresa;
  IF FOUND THEN
    RAISE EXCEPTION 'Datos duplicados';
  ELSE
    INSERT INTO productos (descripcion,idmarca,stock,stock_minimo,codigobarras,codigointerno,precioventa,preciocompra,id_categoria,id_empresa)
    VALUES (_descripcion,_idmarca,_stock,_stock_minimo,_codigobarras,_codigointerno,_precioventa,_preciocompra,_id_categoria,_id_empresa);
  END IF;
END;
$function$
```

### `insertpermisos`
```sql
CREATE OR REPLACE FUNCTION public.insertpermisos()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$ 
declare item record;
begin
 if new.tipouser='superadmin' then
 insert into empresa(nombre, simbolomoneda, iduseradmin)
 values('NuevaEmpresa', '$', new.id);
 end if;
 for item in select id from modulos
 loop
 if new.tipouser='superadmin' then
  insert into permisos(id_usuario, idmodulo)
  values(new.id, item.id);
 end if;
 end loop;
 return new;
end
$function$
```
