using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public enum ProjectMediaKind
{
    Screenshot,
    Diagram
}

// A single image attached to a project's gallery (screenshot or architecture/UML diagram);
// SortOrder preserves display order
public class ProjectMedia
{
    [Key]
    public int Id { get; set; }

    [ForeignKey(nameof(Project))]
    public int ProjectId { get; set; }
    public Project Project { get; set; } = new();

    [MaxLength(500)]
    public string Url { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Caption { get; set; }

    public ProjectMediaKind Kind { get; set; } = ProjectMediaKind.Screenshot;

    public int SortOrder { get; set; }
}
