using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

// A single bullet point under an experience entry; SortOrder preserves display order
public class ExperienceHighlight
{
    [Key]
    public int Id { get; set; }

    [ForeignKey(nameof(Experience))]
    public int ExperienceId { get; set; }
    public Experience Experience { get; set; } = new();

    [MaxLength(500)]
    public string Text { get; set; } = string.Empty;

    public int SortOrder { get; set; }
}
