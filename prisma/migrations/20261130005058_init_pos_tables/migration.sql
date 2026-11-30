BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Usuario] (
    [id] INT NOT NULL IDENTITY(1,1),
    [nombre] VARCHAR(100) NOT NULL,
    [email] VARCHAR(120) NOT NULL,
    [password] VARCHAR(255) NOT NULL,
    [rol] VARCHAR(20) NOT NULL CONSTRAINT [Usuario_rol_df] DEFAULT 'CAJERO',
    [activo] BIT NOT NULL CONSTRAINT [Usuario_activo_df] DEFAULT 1,
    [creadoEn] DATETIME2 NOT NULL CONSTRAINT [Usuario_creadoEn_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Usuario_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Usuario_email_key] UNIQUE NONCLUSTERED ([email])
);

-- CreateTable
CREATE TABLE [dbo].[Categoria] (
    [id] INT NOT NULL IDENTITY(1,1),
    [nombre] VARCHAR(80) NOT NULL,
    [descripcion] VARCHAR(255),
    CONSTRAINT [Categoria_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Categoria_nombre_key] UNIQUE NONCLUSTERED ([nombre])
);

-- CreateTable
CREATE TABLE [dbo].[Producto] (
    [id] INT NOT NULL IDENTITY(1,1),
    [codigoBarras] VARCHAR(20) NOT NULL,
    [nombre] VARCHAR(100) NOT NULL,
    [precioCompra] DECIMAL(10,2) NOT NULL,
    [precioVenta] DECIMAL(10,2) NOT NULL,
    [stock] INT NOT NULL CONSTRAINT [Producto_stock_df] DEFAULT 0,
    [activo] BIT NOT NULL CONSTRAINT [Producto_activo_df] DEFAULT 1,
    [categoriaId] INT NOT NULL,
    CONSTRAINT [Producto_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Producto_codigoBarras_key] UNIQUE NONCLUSTERED ([codigoBarras])
);

-- CreateTable
CREATE TABLE [dbo].[Venta] (
    [id] INT NOT NULL IDENTITY(1,1),
    [fecha] DATETIME2 NOT NULL CONSTRAINT [Venta_fecha_df] DEFAULT CURRENT_TIMESTAMP,
    [total] DECIMAL(10,2) NOT NULL,
    [usuarioId] INT NOT NULL,
    CONSTRAINT [Venta_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[DetalleVenta] (
    [id] INT NOT NULL IDENTITY(1,1),
    [cantidad] INT NOT NULL,
    [precioUnitario] DECIMAL(10,2) NOT NULL,
    [subtotal] DECIMAL(10,2) NOT NULL,
    [ventaId] INT NOT NULL,
    [productoId] INT NOT NULL,
    CONSTRAINT [DetalleVenta_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [DetalleVenta_ventaId_key] UNIQUE NONCLUSTERED ([ventaId])
);

-- AddForeignKey
ALTER TABLE [dbo].[Producto] ADD CONSTRAINT [Producto_categoriaId_fkey] FOREIGN KEY ([categoriaId]) REFERENCES [dbo].[Categoria]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Venta] ADD CONSTRAINT [Venta_usuarioId_fkey] FOREIGN KEY ([usuarioId]) REFERENCES [dbo].[Usuario]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[DetalleVenta] ADD CONSTRAINT [DetalleVenta_ventaId_fkey] FOREIGN KEY ([ventaId]) REFERENCES [dbo].[Venta]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[DetalleVenta] ADD CONSTRAINT [DetalleVenta_productoId_fkey] FOREIGN KEY ([productoId]) REFERENCES [dbo].[Producto]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
