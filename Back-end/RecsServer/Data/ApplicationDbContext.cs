using Microsoft.EntityFrameworkCore;
using RecsServer.Models;
using System;

namespace RecsServer.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Pessoa> Pessoa { get; set; }
        public DbSet<Categoria> Categoria { get; set; }
        public DbSet<Transacao> Transacao { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Pessoa>(entity =>
            {
                entity.ToTable("PESSOA");
                entity.HasKey(p => p.Id);
                entity.Property(p => p.Id).HasColumnName("ID");
                entity.Property(p => p.Nome).HasColumnName("NOME").HasMaxLength(200);
                entity.Property(p => p.Idade).HasColumnName("IDADE");
            });

            modelBuilder.Entity<Categoria>(entity =>
            {
                entity.ToTable("CATEGORIA");
                entity.HasKey(c => c.Id);
                entity.Property(c => c.Id).HasColumnName("ID");
                entity.Property(c => c.Descricao).HasColumnName("DESCRICAO").HasMaxLength(400);
                entity.Property(c => c.Finalidade).HasColumnName("FINALIDADE");
            });

            modelBuilder.Entity<Transacao>(entity =>
            {
                entity.ToTable("TRANSACAO");
                entity.HasKey(t => t.Id);
                entity.Property(t => t.Id).HasColumnName("ID");
                entity.Property(t => t.Descricao).HasColumnName("DESCRICAO").HasMaxLength(400);
                entity.Property(t => t.Valor).HasColumnName("VALOR").HasConversion<Decimal>();
                entity.Property(t => t.Tipo).HasColumnName("TIPO");
                entity.Property(t => t.IdPessoa).HasColumnName("ID_PESSOA");
                entity.HasOne(t => t.Pessoa)
                    .WithMany(p => p.Transacoes)
                    .HasForeignKey(t => t.IdPessoa);
                entity.Property(t => t.IdCategoria).HasColumnName("ID_CATEGORIA");
                entity.HasOne(t => t.Categoria)
                .WithMany(c => c.Transacoes)
                .HasForeignKey(t => t.IdCategoria);
            });

            base.OnModelCreating(modelBuilder);
        }
    }
}
