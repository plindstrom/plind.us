<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

<xsl:template match="/">
    <html lang="en">
        <head>
            <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/>
            <title><xsl:value-of select="recipe/name"/> - Recipe Book - plind.us</title>
            <link rel="stylesheet" type="text/css" href="/css/global.css"/>
            <link rel="icon" type="image/ico" href="/favicon.ico" sizes="16x16 32x32"/>
            <link rel="icon" type="image/svg+xml" href="/favicon.svg"/>
        </head>
        <body>
            <header>
                <h1><a href="https://www.plind.us">plind.us</a></h1>
            </header>
            <nav>
                <ul class="breadcrumb">
                    <li><a href="../">Home</a></li>
                    <li><a href="../recipes.html">Recipe Book</a></li>
                    <li><xsl:value-of select="recipe/name"/></li>
                </ul>
            </nav>
            <main>
                <h2><xsl:value-of select="recipe/name"/></h2>
                <xsl:if test="recipe/summary">
                <p><xsl:value-of select="recipe/summary"/></p>
                </xsl:if>
                <ul>
                    <li>Servings: <xsl:value-of select="recipe/servings"/></li>
                    <li>Difficulty: <xsl:value-of select="recipe/difficulty"/></li>
                    <li>Time: <xsl:value-of select="recipe/time"/></li>
                </ul>
                <h3>Ingredients</h3>
                <ul>
                    <xsl:for-each select="recipe/ingredients/ingredient">
                    <li><xsl:value-of select="concat(amount, ' ')"/><xsl:value-of select="description"/></li>
                    </xsl:for-each>
                </ul>
                <h3>Directions</h3>
                <ol class="recipe-directions">
                    <xsl:for-each select="recipe/directions/step">
                    <li><xsl:value-of select="description"/></li>
                    </xsl:for-each>
                </ol>
                <xsl:if test="recipe/tips">
                <h3>Tips &amp; Ideas</h3>
                <ul>
                    <xsl:for-each select="recipe/tips/tip">
                    <li><xsl:value-of select="description"/></li>
                    </xsl:for-each>
                </ul>
                </xsl:if>
                <xsl:if test="recipe/nutrition">
                <h3>Nutrition Information</h3>
                <ul>
                    <li>Calories: <xsl:value-of select="recipe/nutrition/calories/value"/><xsl:value-of select="recipe/nutrition/calories/unit"/></li>
                    <li>Fat: <xsl:value-of select="recipe/nutrition/fat/value"/><xsl:value-of select="recipe/nutrition/fat/unit"/></li>
                    <li>Saturated Fat: <xsl:value-of select="recipe/nutrition/saturated_fat/value"/><xsl:value-of select="recipe/nutrition/saturated_fat/unit"/></li>
                </ul>
                </xsl:if>
                <xsl:if test="recipe/source">
                <h3>Source</h3>
                <p><xsl:text>"</xsl:text><xsl:value-of select="recipe/source/publication"/><xsl:text>" </xsl:text><i><xsl:value-of select="recipe/source/title"/></i><xsl:text>, </xsl:text><a href="{recipe/source/url}"><xsl:value-of select="recipe/source/url"/></a><xsl:text>.  Accessed </xsl:text><xsl:value-of select="recipe/source/date_accessed"/><xsl:text>.</xsl:text></p>
                </xsl:if>
                <p class="back-link"><a href="../recipes.html">↩ Back to Recipe Book</a></p>
            </main>
            <footer>
                <p>Last updated: <em>2025-07-21 13:27:47</em><br/><a href="http://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 Int'l License</a></p>
            </footer>
        </body>
    </html>
    <!-- (c) Copyright 2003-2026 -->

</xsl:template>

</xsl:stylesheet>
