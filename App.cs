using System;
using System.Collections.Generic;
using System.Linq;

namespace teamfighttacticsmenu;

public static class BuildInfo
{
    public const string Version = "ak4d-295085";
    private static readonly string[] TOPICS = { "core", "utils", "misc" };

public static IReadOnlyList<string> Head()
        => TOPICS.Take(2).ToArray();
}
// fns8-8443
