using System;
using File = System.IO.File;
using Path = System.IO.Path;
using System.Reflection;
using System.Runtime.InteropServices;
using Inventor;

static class InventorSmoke
{
    static int Main(string[] args)
    {
        AppDomain.CurrentDomain.AssemblyResolve += (_, eventArgs) =>
        {
            string file = new AssemblyName(eventArgs.Name).Name + ".dll";
            string atBin = Path.Combine(args[0], file);
            string atPublic = Path.Combine(args[0], "Public Assemblies", file);
            if (File.Exists(atBin)) return Assembly.LoadFrom(atBin);
            return File.Exists(atPublic) ? Assembly.LoadFrom(atPublic) : null;
        };
        try { return Test(args[1], args[2]); }
        catch (Exception error) { Console.Error.WriteLine(error); return 1; }
    }

    static int Test(string rules, string templateDirectory)
    {
        var app = (Inventor.Application)Marshal.GetActiveObject("Inventor.Application");
        Console.WriteLine("Inventor major version: " + app.SoftwareVersion.Major);
        if (app.SoftwareVersion.Major != 25) throw new InvalidOperationException("Inventor 2021 required.");
        var addin = app.ApplicationAddIns.ItemById["{3BDD8D79-2179-4B11-8A5A-257B1C0263AC}"];
        if (!addin.Activated) throw new InvalidOperationException("iLogic add-in must be active.");
        dynamic automation = addin.Automation;
        bool silent = automation.SilentOperation;
        bool eventRules = automation.RulesOnEventsEnabled;
        int failed = 0;
        try
        {
            automation.RulesOnEventsEnabled = false;
            automation.SilentOperation = true;
            string scratch = Path.Combine(Path.GetTempPath(), "MK-iLogic-Test-" + Guid.NewGuid().ToString("N"));
            System.IO.Directory.CreateDirectory(scratch);
            string modelPath = Path.Combine(scratch, "TestBox.ipt");
            failed += Check(app, (object)automation, rules, templateDirectory, DocumentTypeEnum.kPartDocumentObject,
                "Standard.ipt", document => MakePart(app, (PartDocument)document, modelPath),
                "document-summary", "part-extents", "part-number-audit");
            failed += Check(app, (object)automation, rules, templateDirectory, DocumentTypeEnum.kDrawingDocumentObject,
                "Standard.idw", document => MakeDrawing(app, (DrawingDocument)document, modelPath),
                "drawing-sheet-summary", "overridden-dimensions", "detached-dimensions", "drawing-view-scales");
            failed += Check(app, (object)automation, rules, templateDirectory, DocumentTypeEnum.kAssemblyDocumentObject,
                "Standard.iam", document => ((AssemblyDocument)document).ComponentDefinition.Occurrences
                    .Add(modelPath, app.TransientGeometry.CreateMatrix()), "component-counts");
            try { File.Delete(modelPath); } catch (System.IO.IOException) { }
        }
        finally
        {
            automation.SilentOperation = silent;
            automation.RulesOnEventsEnabled = eventRules;
        }
        return failed == 0 ? 0 : 2;
    }

    static int Check(Inventor.Application app, dynamic automation, string directory, string templates,
        DocumentTypeEnum type, string template, Action<Document> prepare, params string[] ruleIds)
    {
        int failed = 0;
        var doc = app.Documents.Add(type, Path.Combine(templates, template), false);
        try
        {
            prepare(doc);
            foreach (string id in ruleIds)
            {
                try
                {
                    bool dirty = doc.Dirty;
                    int result = automation.RunExternalRule(doc, Path.Combine(directory, id + ".iLogicVb"));
                    if (result != 0 || doc.Dirty != dirty) failed++;
                    Console.WriteLine(id + " | result=" + result + " | dirty unchanged=" + (doc.Dirty == dirty));
                }
                catch (Exception error)
                {
                    failed++;
                    Console.WriteLine(id + " | failed: " + error.Message);
                }
            }
        }
        finally { doc.Close(true); }
        return failed;
    }

    static void MakePart(Inventor.Application app, PartDocument part, string modelPath)
    {
        var definition = part.ComponentDefinition;
        var geometry = app.TransientGeometry;
        var sketch = definition.Sketches.Add(definition.WorkPlanes[3]);
        sketch.SketchLines.AddAsTwoPointRectangle(geometry.CreatePoint2d(0, 0), geometry.CreatePoint2d(4, 3));
        var extrudes = definition.Features.ExtrudeFeatures;
        var feature = extrudes.CreateExtrudeDefinition(sketch.Profiles.AddForSolid(), PartFeatureOperationEnum.kJoinOperation);
        feature.SetDistanceExtent(2d, PartFeatureExtentDirectionEnum.kPositiveExtentDirection);
        extrudes.Add(feature);
        part.SaveAs(modelPath, false);
    }

    static void MakeDrawing(Inventor.Application app, DrawingDocument drawing, string modelPath)
    {
        var model = app.Documents.Open(modelPath, false);
        try
        {
            var geometry = app.TransientGeometry;
            var sheet = drawing.ActiveSheet;
            var center = geometry.CreatePoint2d(sheet.Width / 2, sheet.Height / 2);
            var view = sheet.DrawingViews.AddBaseView(model, center, 1,
                ViewOrientationTypeEnum.kFrontViewOrientation, DrawingViewStyleEnum.kHiddenLineRemovedDrawingViewStyle);
            foreach (DrawingCurve curve in view.DrawingCurves[Type.Missing])
            {
                if (curve.CurveType != CurveTypeEnum.kLineSegmentCurve) continue;
                var start = curve.StartPoint;
                var end = curve.EndPoint;
                if (Math.Abs(start.Y - end.Y) > 0.01 || Math.Abs(start.X - end.X) < 0.01) continue;
                var location = geometry.CreatePoint2d((start.X + end.X) / 2, start.Y + 1);
                var dimension = sheet.DrawingDimensions.GeneralDimensions.AddLinear(location,
                    sheet.CreateGeometryIntent(curve), DimensionType: DimensionTypeEnum.kHorizontalDimensionType);
                dimension.ModelValueOverridden = true;
                return;
            }
            throw new InvalidOperationException("Test view has no dimensionable horizontal edge.");
        }
        finally { model.ReleaseReference(); }
    }
}
