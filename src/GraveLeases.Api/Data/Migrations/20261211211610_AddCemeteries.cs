using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GraveLeases.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddCemeteries : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Cemeteries",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cemeteries", x => x.Id);
                });

            // The data from before this migration becomes the first cemetery, which the two sample users share.
            // An empty database gets its first cemetery from SampleData instead.
            migrationBuilder.Sql(
                "INSERT INTO Cemeteries (Id) SELECT 1 WHERE EXISTS (SELECT 1 FROM Users) OR EXISTS (SELECT 1 FROM Graves);");

            migrationBuilder.DropIndex(
                name: "IX_Graves_Section_Row_Place",
                table: "Graves");

            migrationBuilder.AddColumn<int>(
                name: "CemeteryId",
                table: "Users",
                type: "INTEGER",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.AddColumn<DateOnly>(
                name: "GuestSince",
                table: "Users",
                type: "TEXT",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "CemeteryId",
                table: "Graves",
                type: "INTEGER",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.CreateIndex(
                name: "IX_Users_CemeteryId",
                table: "Users",
                column: "CemeteryId");

            migrationBuilder.CreateIndex(
                name: "IX_Graves_CemeteryId_Section_Row_Place",
                table: "Graves",
                columns: new[] { "CemeteryId", "Section", "Row", "Place" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Graves_Cemeteries_CemeteryId",
                table: "Graves",
                column: "CemeteryId",
                principalTable: "Cemeteries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Users_Cemeteries_CemeteryId",
                table: "Users",
                column: "CemeteryId",
                principalTable: "Cemeteries",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Graves_Cemeteries_CemeteryId",
                table: "Graves");

            migrationBuilder.DropForeignKey(
                name: "FK_Users_Cemeteries_CemeteryId",
                table: "Users");

            migrationBuilder.DropTable(
                name: "Cemeteries");

            migrationBuilder.DropIndex(
                name: "IX_Users_CemeteryId",
                table: "Users");

            migrationBuilder.DropIndex(
                name: "IX_Graves_CemeteryId_Section_Row_Place",
                table: "Graves");

            migrationBuilder.DropColumn(
                name: "CemeteryId",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "GuestSince",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "CemeteryId",
                table: "Graves");

            migrationBuilder.CreateIndex(
                name: "IX_Graves_Section_Row_Place",
                table: "Graves",
                columns: new[] { "Section", "Row", "Place" },
                unique: true);
        }
    }
}
