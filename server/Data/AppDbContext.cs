using Microsoft.EntityFrameworkCore;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Project> Projects => Set<Project>();
    public DbSet<Skill> Skills => Set<Skill>();
    public DbSet<ProjectSkill> ProjectSkills => Set<ProjectSkill>();
    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();
    public DbSet<Experience> Experiences => Set<Experience>();
    public DbSet<SiteStatus> SiteStatuses => Set<SiteStatus>();
    public DbSet<ExperienceSkill> ExperienceSkills => Set<ExperienceSkill>();
    public DbSet<ExperienceHighlight> ExperienceHighlights => Set<ExperienceHighlight>();
    public DbSet<ProjectMedia> ProjectMedia => Set<ProjectMedia>();

    // Composite keys and foreign keys are declared with attributes on the models themselves
    // ([PrimaryKey], [ForeignKey]). The one thing attributes can't express is this enum-to-string
    // column conversion, so it's the only relationship/schema config left here.
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<ContactMessage>()
            .Property(cm => cm.Status)
            .HasConversion<string>(); // Store enum as string in the database
    }
}