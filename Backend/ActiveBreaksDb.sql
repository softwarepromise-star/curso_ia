-- Script para la creación de la base de datos y la tabla ActiveBreaks
-- Basado en las especificaciones del archivo backEnd.md

-- Opcional: Crear la base de datos si no existe
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'ActiveBreaksDb')
BEGIN
    CREATE DATABASE ActiveBreaksDb;
END
GO

USE ActiveBreaksDb;
GO

-- Crear la tabla para la entidad ActiveBreak
IF EXISTS (SELECT * FROM sysobjects WHERE name='ActiveBreaks' and xtype='U')
BEGIN
    DROP TABLE ActiveBreaks;
END

CREATE TABLE ActiveBreaks (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    ExerciseName NVARCHAR(150) NOT NULL,
    PersonInCharge NVARCHAR(255) NOT NULL,
    StartDate DATETIME2 NOT NULL,
    EndDate DATETIME2 NOT NULL,
    Duration INT NOT NULL,
    Notes NVARCHAR(MAX) NULL,
    IsCompleted BIT NOT NULL DEFAULT 0,
    CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
);
GO
